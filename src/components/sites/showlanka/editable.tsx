import { cn } from "@/lib/utils";
import { getBlock } from "@/lib/server/page-content";
import { splitTextBlock } from "./content/blocks";

/**
 * Text that can be changed in the admin's "Page content" section (blocks are listed in
 * content/blocks.ts). Server component: pass it as a prop or child to client components.
 * When the admin picks another tag, `like-<built-in tag>` keeps the original look.
 */
export async function Editable({ id, className }: { id: string; className?: string }) {
  const { block, html } = await getBlock(id);
  if (!html) return null;
  if (block.kind === "rich") return <div className={cn("rich-text", className)} dangerouslySetInnerHTML={{ __html: html }} />;
  if (block.kind === "inline") return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;

  const parts = splitTextBlock(html);
  const builtin = splitTextBlock(block.html);
  if (!parts || !builtin) throw new Error(`Content block "${id}" is not a single heading or paragraph`);
  const Tag = parts.tag;
  const look = parts.tag !== builtin.tag && `like-${builtin.tag}`;
  return <Tag className={[className, look].filter(Boolean).join(" ") || undefined} dangerouslySetInnerHTML={{ __html: parts.inner }} />;
}
