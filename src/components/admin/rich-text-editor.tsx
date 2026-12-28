"use client";

import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { Placeholder } from "@tiptap/extensions";
import { Fragment, Slice } from "@tiptap/pm/model";
import { TextSelection } from "@tiptap/pm/state";
import type { EditorView } from "@tiptap/pm/view";
import { EditorContent, Node, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  LoaderCircle,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Strikethrough,
  Table as TableIcon,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
  Underline,
  Undo2,
} from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { uploadImage } from "./image-field";
import { buttonClass, inputClass } from "./ui";
import "./rich-text-editor.css";

const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif,image/avif";
const imageFiles = (list: FileList | null | undefined) => Array.from(list ?? []).filter((f) => f.type.startsWith("image/"));

/** Adds https:// to bare addresses such as "example.com/page"; leaves site paths, anchors, mail and phone links. */
function normaliseUrl(raw: string) {
  const url = raw.trim();
  if (!url || /^(https?:|mailto:|tel:|\/|#)/i.test(url)) return url;
  return `https://${url}`;
}

/**
 * article: headings 2–3 and everything else (the headline is the page's H1)
 * rich:    the same with headings 1–4
 * text:    a single heading or paragraph, with a choice of tag
 * inline:  a single line of words, no tag to choose
 */
export type EditorMode = "article" | "rich" | "text" | "inline";

const HEADINGS = [
  { level: 1, icon: Heading1 },
  { level: 2, icon: Heading2 },
  { level: 3, icon: Heading3 },
  { level: 4, icon: Heading4 },
] as const;

/** Document that holds exactly one block, for the "text" and "inline" modes. */
const SingleBlockDocument = Node.create({ name: "doc", topNode: true, content: "block" });

type Props = {
  id?: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  mode?: EditorMode;
  /** Accessible name of the text area */
  label?: string;
};

/**
 * Rich-text editor (TipTap). Produces HTML; the Server Action sanitises it before saving.
 * Images upload to the media bucket from the toolbar, by drag and drop, or by pasting.
 */
export function RichTextEditor({ id, value, onChange, placeholder, mode = "article", label = "Article" }: Props) {
  const single = mode === "text" || mode === "inline";
  const headings = HEADINGS.filter((h) => (mode === "article" ? h.level === 2 || h.level === 3 : mode !== "inline"));
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [error, setError] = useState("");
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkNewTab, setLinkNewTab] = useState(false);

  /** Upload images and insert them at `pos` (or the cursor), in order. */
  const insertImages = async (view: EditorView, files: File[], pos?: number) => {
    if (!files.length) return;
    setError("");
    setUploading((n) => n + files.length);
    let at = pos;
    for (const file of files) {
      try {
        const src = await uploadImage(file);
        const node = view.state.schema.nodes.image.create({ src, alt: "" });
        const insertAt = Math.min(at ?? view.state.selection.to, view.state.doc.content.size);
        const tr = view.state.tr.insert(insertAt, node);
        view.dispatch(tr);
        at = insertAt + node.nodeSize;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed.");
      } finally {
        setUploading((n) => n - 1);
      }
    }
    view.focus();
  };

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      ...(single ? [SingleBlockDocument] : []),
      StarterKit.configure({
        heading: headings.length ? { levels: headings.map((h) => h.level) } : false,
        ...(single
          ? {
              document: false,
              blockquote: false,
              bulletList: false,
              codeBlock: false,
              horizontalRule: false,
              listItem: false,
              listKeymap: false,
              orderedList: false,
              trailingNode: false,
            }
          : {}),
        link: { openOnClick: false, autolink: true, defaultProtocol: "https", HTMLAttributes: { target: null, rel: null } },
      }),
      ...(single
        ? []
        : [
            Image.configure({ inline: false, allowBase64: false }),
            TableKit.configure({ table: { resizable: true } }),
            TextAlign.configure({ types: ["heading", "paragraph"] }),
          ]),
      Placeholder.configure({ placeholder: placeholder ?? "Write the article…" }),
    ],
    content: value,
    editorProps: {
      attributes: { ...(id ? { id } : {}), class: cn("rte-content", single && "rte-single"), "aria-label": label, "aria-multiline": "true", role: "textbox" },
      handleDrop: (view, event, _slice, moved) => {
        const files = imageFiles(event.dataTransfer?.files);
        if (moved || !files.length) return false;
        event.preventDefault();
        if (single) return true;
        const pos = view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos;
        void insertImages(view, files, pos);
        return true;
      },
      handlePaste: (view, event) => {
        // One block only: paste as plain text, with line breaks instead of new paragraphs.
        const text = single ? event.clipboardData?.getData("text/plain").trim() : "";
        if (text) {
          event.preventDefault();
          const { hardBreak } = view.state.schema.nodes;
          const nodes = text.split(/\s*\r?\n\s*/).flatMap((line, i) => [...(i ? [hardBreak.create()] : []), view.state.schema.text(line)]);
          view.dispatch(view.state.tr.replaceSelection(new Slice(Fragment.from(nodes), 0, 0)).scrollIntoView());
          return true;
        }
        const files = imageFiles(event.clipboardData?.files);
        if (!files.length) return false;
        event.preventDefault();
        if (single) return true;
        void insertImages(view, files);
        return true;
      },
      handleKeyDown: (view, event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          setLinkOpen(true);
          return true;
        }
        // Select the words, not the block around them, so typing over everything keeps the tag.
        if (single && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a") {
          event.preventDefault();
          const { doc, tr } = view.state;
          view.dispatch(tr.setSelection(TextSelection.create(doc, 1, doc.content.size - 1)));
          return true;
        }
        if (single && event.key === "Enter") {
          event.preventDefault();
          view.dispatch(view.state.tr.replaceSelectionWith(view.state.schema.nodes.hardBreak.create()).scrollIntoView());
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? "" : e.getHTML()),
  });

  if (!editor) {
    return <div className={cn(inputClass, single ? "min-h-24" : "min-h-96", "text-slate-400")}>Loading editor…</div>;
  }

  const openLink = () => {
    const attrs = editor.getAttributes("link") as { href?: string; target?: string | null };
    setLinkUrl(attrs.href ?? "");
    setLinkNewTab(attrs.target === "_blank");
    setLinkOpen(true);
  };
  const applyLink = () => {
    const href = normaliseUrl(linkUrl);
    const chain = editor.chain().focus().extendMarkRange("link");
    if (href) chain.setLink({ href, target: linkNewTab ? "_blank" : null }).run();
    else chain.unsetLink().run();
    setLinkOpen(false);
  };
  const removeLink = () => {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setLinkOpen(false);
  };

  const inTable = editor.isActive("table");
  const imageSelected = editor.isActive("image");
  const imageAlt = imageSelected ? String((editor.getAttributes("image") as { alt?: string }).alt ?? "") : "";

  return (
    <div className="rounded-lg border border-slate-300 bg-white shadow-xs focus-within:border-[#0057a7] focus-within:ring-3 focus-within:ring-[#0057a7]/15">
      <div className="sticky top-0 z-10 rounded-t-lg border-b border-slate-200 bg-white/95 backdrop-blur">
        <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5 p-1.5">
          <Tool label="Undo (Ctrl+Z)" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()}>
            <Undo2 />
          </Tool>
          <Tool label="Redo (Ctrl+Shift+Z)" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()}>
            <Redo2 />
          </Tool>
          <Divider />
          {mode !== "inline" && (
            <>
              <Tool label="Paragraph <p>" active={editor.isActive("paragraph") && !inTable} onClick={() => editor.chain().focus().setParagraph().run()}>
                <Pilcrow />
              </Tool>
              {headings.map(({ level, icon: Icon }) => (
                <Tool
                  key={level}
                  label={`Heading ${level} <h${level}>`}
                  active={editor.isActive("heading", { level })}
                  onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
                >
                  <Icon />
                </Tool>
              ))}
              <Divider />
            </>
          )}
          <Tool label="Bold (Ctrl+B)" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}>
            <Bold />
          </Tool>
          <Tool label="Italic (Ctrl+I)" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>
            <Italic />
          </Tool>
          <Tool label="Underline (Ctrl+U)" active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()}>
            <Underline />
          </Tool>
          <Tool label="Strikethrough" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}>
            <Strikethrough />
          </Tool>
          <Tool label="Link (Ctrl+K)" active={editor.isActive("link") || linkOpen} onClick={() => (linkOpen ? setLinkOpen(false) : openLink())}>
            <LinkIcon />
          </Tool>
          {!single && (
            <>
              <Divider />
              <Tool label="Align left" active={editor.isActive({ textAlign: "left" })} onClick={() => editor.chain().focus().setTextAlign("left").run()}>
                <TextAlignStart />
              </Tool>
              <Tool label="Align centre" active={editor.isActive({ textAlign: "center" })} onClick={() => editor.chain().focus().setTextAlign("center").run()}>
                <TextAlignCenter />
              </Tool>
              <Tool label="Align right" active={editor.isActive({ textAlign: "right" })} onClick={() => editor.chain().focus().setTextAlign("right").run()}>
                <TextAlignEnd />
              </Tool>
              <Divider />
              <Tool label="Bulleted list" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}>
                <List />
              </Tool>
              <Tool label="Numbered list" active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
                <ListOrdered />
              </Tool>
              <Tool label="Quote" active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
                <Quote />
              </Tool>
              <Tool label="Divider line" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
                <Minus />
              </Tool>
              <Divider />
              <Tool label="Insert image" onClick={() => fileInput.current?.click()} disabled={uploading > 0}>
                {uploading > 0 ? <LoaderCircle className="animate-spin" /> : <ImagePlus />}
              </Tool>
              <Tool
                label="Insert table"
                active={inTable}
                disabled={inTable}
                onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
              >
                <TableIcon />
              </Tool>
            </>
          )}
          {uploading > 0 && <span className="ml-1 text-xs text-slate-500">Uploading {uploading === 1 ? "image" : `${uploading} images`}…</span>}
        </div>

        {linkOpen && (
          <ContextBar>
            <input
              autoFocus
              className={cn(inputClass, "h-8 max-w-sm py-1")}
              value={linkUrl}
              placeholder="https://… or /page-on-this-site"
              aria-label="Link address"
              onChange={(e) => setLinkUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyLink();
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setLinkOpen(false);
                  editor.commands.focus();
                }
              }}
            />
            <label className="flex items-center gap-1.5 text-xs text-slate-600">
              <input type="checkbox" className="size-3.5 accent-[#0057a7]" checked={linkNewTab} onChange={(e) => setLinkNewTab(e.target.checked)} />
              Open in new tab
            </label>
            <SmallButton onClick={applyLink} primary>
              Apply
            </SmallButton>
            {editor.isActive("link") && <SmallButton onClick={removeLink}>Remove link</SmallButton>}
          </ContextBar>
        )}

        {imageSelected && (
          <ContextBar>
            <label htmlFor="rte-alt" className="text-xs font-medium text-slate-600">
              Alt text
            </label>
            <input
              id="rte-alt"
              className={cn(inputClass, "h-8 max-w-md py-1")}
              value={imageAlt}
              placeholder="Describe the image for search engines and screen readers"
              onChange={(e) => editor.chain().updateAttributes("image", { alt: e.target.value }).run()}
            />
            <SmallButton onClick={() => editor.chain().focus().deleteSelection().run()}>Remove image</SmallButton>
          </ContextBar>
        )}

        {inTable && (
          <ContextBar>
            <span className="text-xs font-medium text-slate-600">Table</span>
            <SmallButton onClick={() => editor.chain().focus().addRowBefore().run()}>+ Row above</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().addRowAfter().run()}>+ Row below</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().addColumnBefore().run()}>+ Column left</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().addColumnAfter().run()}>+ Column right</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().deleteRow().run()}>Delete row</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().deleteColumn().run()}>Delete column</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().toggleHeaderRow().run()}>Header row</SmallButton>
            <SmallButton onClick={() => editor.chain().focus().mergeOrSplit().run()} disabled={!editor.can().mergeOrSplit()}>
              Merge / split cells
            </SmallButton>
            <SmallButton onClick={() => editor.chain().focus().deleteTable().run()} danger>
              Delete table
            </SmallButton>
          </ContextBar>
        )}
      </div>

      <EditorContent editor={editor} />

      <input
        ref={fileInput}
        type="file"
        multiple
        accept={IMAGE_TYPES}
        className="hidden"
        onChange={(e) => {
          void insertImages(editor.view, imageFiles(e.target.files));
          e.target.value = "";
        }}
      />
      {error && (
        <p role="alert" className="border-t border-slate-200 px-3 py-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function Tool({ label, active, disabled, onClick, children }: { label: string; active?: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active ?? undefined}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4",
        active && "bg-[#0057a7]/10 text-[#0057a7] hover:bg-[#0057a7]/15 hover:text-[#0057a7]",
      )}
    >
      {children}
    </button>
  );
}

const Divider = () => <span aria-hidden className="mx-1 h-5 w-px bg-slate-200" />;

const ContextBar = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-200 bg-slate-50 px-2 py-1.5">{children}</div>
);

function SmallButton({ onClick, disabled, primary, danger, children }: { onClick: () => void; disabled?: boolean; primary?: boolean; danger?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        buttonClass.ghost,
        "h-7 border border-slate-200 bg-white px-2 text-xs disabled:opacity-40",
        primary && "border-[#0057a7] bg-[#0057a7] text-white hover:bg-[#004a8f] hover:text-white",
        danger && "border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800",
      )}
    >
      {children}
    </button>
  );
}
