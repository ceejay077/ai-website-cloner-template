import { cache } from "react";
import { htmlToText } from "@/components/admin/models";
import { contentPages, findBlock, splitTextBlock, type ContentBlock } from "@/components/sites/showlanka/content/blocks";
import { renderRichHtml, sanitizeInlineHtml, sanitizeRichHtml } from "@/lib/article-html";
import { createClient, createPublicClient } from "@/lib/supabase/server";
import { check, toMs } from "./db";

type ContentRow = { id: string; html: string; updated_at: string };

/** Edited blocks for the public site, read once per render. No database → built-in text. */
const publicOverrides = cache(async () => {
  try {
    const rows = check(await createPublicClient().from("page_content").select("id, html"), "page content") as Pick<ContentRow, "id" | "html">[];
    return new Map(rows.map((r) => [r.id, r.html]));
  } catch (err) {
    console.warn("[page content] database unavailable, using built-in text:", err);
    return new Map<string, string>();
  }
});

/** Cleans editor HTML to what the block allows. null = not valid for this kind of block. "" = empty. */
export function cleanBlockHtml(block: ContentBlock, html: string): string | null {
  if (block.kind === "rich") return sanitizeRichHtml(html);
  if (block.kind === "inline") return sanitizeInlineHtml(html, false);
  const clean = sanitizeInlineHtml(html, true);
  if (!clean) return "";
  const parts = splitTextBlock(clean);
  return parts && (parts.inner.trim() ? clean : "");
}

/** HTML to show for a block: the admin's version where there is one, otherwise the built-in one. */
export async function getBlock(id: string): Promise<{ block: ContentBlock; html: string }> {
  const block = findBlock(id);
  if (!block) throw new Error(`Unknown content block "${id}"`);
  const stored = (await publicOverrides()).get(id);
  if (stored === undefined) return { block, html: block.html };
  const clean = cleanBlockHtml(block, stored);
  if (clean === null) return { block, html: block.html };
  return { block, html: block.kind === "rich" ? renderRichHtml(clean) : clean };
}

/** A block as plain text, e.g. for screen-reader labels. */
export const blockText = async (id: string) => htmlToText((await getBlock(id)).html);

// ---------- Admin ----------

export type AdminBlock = ContentBlock & {
  /** The saved version; null while the built-in text is in use, "" when the text is hidden */
  saved: string | null;
  updatedAt: number | null;
};
export type AdminContentPage = { id: string; label: string; path: string; blocks: AdminBlock[] };

/** Every editable block grouped by page, or null when the page_content table has not been created yet. */
export async function adminContentPages(): Promise<AdminContentPage[] | null> {
  const supabase = await createClient();
  const res = await supabase.from("page_content").select("id, html, updated_at");
  if (res.error && (res.error.code === "PGRST205" || res.error.code === "42P01")) return null;
  const stored = new Map((check(res, "page content") as ContentRow[]).map((r) => [r.id, r]));
  return contentPages.map((p) => ({
    ...p,
    blocks: p.blocks.map((b) => {
      const row = stored.get(b.id);
      return { ...b, saved: row ? row.html : null, updatedAt: row ? toMs(row.updated_at) : null };
    }),
  }));
}
