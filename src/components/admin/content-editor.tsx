"use client";

import { ChevronDown, ExternalLink, LoaderCircle, Search } from "lucide-react";
import { useEffect, useMemo, useState, useTransition } from "react";
import { saveContent } from "@/app/admin/actions";
import { splitTextBlock } from "@/components/sites/showlanka/content/blocks";
import type { AdminBlock, AdminContentPage } from "@/lib/server/page-content";
import { cn } from "@/lib/utils";
import { htmlToText } from "./models";
import { RichTextEditor } from "./rich-text-editor";
import { Badge, buttonClass, inputClass } from "./ui";

type Texts = Record<string, string>;

const HINTS = {
  text: "One heading or paragraph. Changing the tag does not change how it looks on the page. Enter starts a new line.",
  inline: "Words only: the tag is fixed here.",
  rich: "Add as many headings, paragraphs, lists, images and tables as you need.",
};

/** "H2" for a single heading, "P", or "Text" for longer rich text. */
function tagLabel(block: AdminBlock, html: string) {
  if (block.kind === "rich") return "Text";
  if (block.kind === "inline") return "Words";
  return (splitTextBlock(html) ?? splitTextBlock(block.html))?.tag.toUpperCase() ?? "P";
}

export function ContentEditor({ pages }: { pages: AdminContentPage[] }) {
  const [pageId, setPageId] = useState(pages[0].id);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  // Unsaved edits and saved versions live here, so switching page or closing a row loses nothing.
  const [drafts, setDrafts] = useState<Texts>({});
  const [saved, setSaved] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(pages.flatMap((p) => p.blocks.map((b) => [b.id, b.saved]))),
  );
  const unsaved = Object.keys(drafts).length;

  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  const current = (b: AdminBlock) => drafts[b.id] ?? saved[b.id] ?? b.html;
  const q = query.trim().toLowerCase();
  const visible = useMemo(() => {
    if (!q) return pages.filter((p) => p.id === pageId);
    return pages
      .map((p) => ({ ...p, blocks: p.blocks.filter((b) => `${b.label} ${htmlToText(saved[b.id] ?? b.html)}`.toLowerCase().includes(q)) }))
      .filter((p) => p.blocks.length);
  }, [pages, pageId, q, saved]);

  const setDraft = (id: string, html: string | null) =>
    setDrafts((d) => {
      const rest = { ...d };
      delete rest[id];
      return html === null ? rest : { ...rest, [id]: html };
    });

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          aria-label="Page"
          className={cn(inputClass, "sm:w-72")}
          value={pageId}
          onChange={(e) => {
            setPageId(e.target.value);
            setQuery("");
            setOpen(null);
          }}
        >
          {pages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        <div className="relative sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search text on all pages…" aria-label="Search text" className={`${inputClass} pl-9`} />
        </div>
        {unsaved > 0 && (
          <span role="status" className="text-sm text-amber-700">
            {unsaved} unsaved {unsaved === 1 ? "change" : "changes"}
          </span>
        )}
      </div>

      <div className="space-y-6">
        {visible.map((page) => (
          <section key={page.id}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-700">
                {page.label} <span className="font-normal text-slate-400">{page.blocks.length}</span>
              </h2>
              <a href={page.path} target="_blank" rel="noopener" className={buttonClass.ghost}>
                <ExternalLink className="size-4" />
                View page
              </a>
            </div>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-xs">
              {page.blocks.map((b) => (
                <BlockRow
                  key={b.id}
                  block={b}
                  html={current(b)}
                  saved={saved[b.id]}
                  dirty={b.id in drafts}
                  open={open === b.id}
                  onToggle={() => setOpen(open === b.id ? null : b.id)}
                  onDraft={(html) => setDraft(b.id, html)}
                  onSaved={(html) => {
                    setSaved((s) => ({ ...s, [b.id]: html }));
                    setDraft(b.id, null);
                  }}
                />
              ))}
            </ul>
          </section>
        ))}
        {!visible.length && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No text matches.</p>}
      </div>
      <p className="mt-6 text-xs text-slate-500">
        Tour texts are edited under “Tours &amp; prices” and articles under “Travel news”. Page titles for search engines are under “SEO”.
      </p>
    </>
  );
}

type RowProps = {
  block: AdminBlock;
  /** Text being edited: the draft, else the saved version, else the built-in one */
  html: string;
  saved: string | null;
  dirty: boolean;
  open: boolean;
  onToggle: () => void;
  onDraft: (html: string | null) => void;
  onSaved: (html: string | null) => void;
};

function BlockRow({ block, html, saved, dirty, open, onToggle, onDraft, onSaved }: RowProps) {
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  // The editor reads its text once, so a new key reloads it after a save, reset or undo.
  const [version, setVersion] = useState(0);
  const [pending, start] = useTransition();
  const excerpt = htmlToText(html);

  const save = (value: string | null) =>
    start(async () => {
      const res = await saveContent(block.id, value);
      if (!res.ok) return setMessage({ ok: false, text: res.error });
      onSaved(res.saved);
      setVersion((v) => v + 1);
      setMessage({
        ok: true,
        text: res.saved === null ? "The original text is back on the website." : res.saved ? "Saved. The live page now shows this." : "Saved. This text is now hidden.",
      });
    });

  return (
    <li>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-50">
        <span className="mt-0.5 w-12 shrink-0 rounded bg-slate-100 py-0.5 text-center text-xs font-semibold text-slate-600">{tagLabel(block, html)}</span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="font-medium text-slate-900">{block.label}</span>
            {dirty && <Badge tone="amber">Not saved</Badge>}
            {saved === "" ? <Badge tone="red">Hidden</Badge> : saved !== null && <Badge tone="blue">Edited</Badge>}
          </span>
          <span className="mt-0.5 block truncate text-xs text-slate-500">{excerpt || (html ? "Image" : "Empty")}</span>
        </span>
        <ChevronDown className={cn("mt-1 size-4 shrink-0 text-slate-400 transition", open && "rotate-180")} />
      </button>

      {open && (
        <div className="space-y-3 border-t border-slate-100 bg-slate-50/60 px-4 py-4">
          <div inert={pending}>
            <RichTextEditor
              key={version}
              mode={block.kind}
              label={block.label}
              value={block.kind === "inline" && !html.startsWith("<p>") ? `<p>${html}</p>` : html}
              placeholder="Empty: this text is hidden on the website"
              onChange={(next) => {
                onDraft(next);
                setMessage(null);
              }}
            />
          </div>
          <p className="text-xs text-slate-500">{HINTS[block.kind]} Save it empty to hide it.</p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={buttonClass.primary} disabled={!dirty || pending} onClick={() => save(html)}>
              {pending && <LoaderCircle className="size-4 animate-spin" />}
              Save
            </button>
            {dirty && (
              <button
                type="button"
                className={buttonClass.secondary}
                disabled={pending}
                onClick={() => {
                  onDraft(null);
                  setVersion((v) => v + 1);
                }}
              >
                Discard changes
              </button>
            )}
            {saved !== null && (
              <button type="button" className={buttonClass.secondary} disabled={pending} onClick={() => save(null)}>
                Restore original
              </button>
            )}
            {message && (
              <span role="status" className={cn("text-sm", message.ok ? "text-emerald-700" : "text-red-700")}>
                {message.text}
              </span>
            )}
          </div>
        </div>
      )}
    </li>
  );
}
