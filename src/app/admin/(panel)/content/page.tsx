import type { Metadata } from "next";
import { ContentEditor } from "@/components/admin/content-editor";
import { Notice, PageHeader } from "@/components/admin/ui";
import { adminContentPages } from "@/lib/server/page-content";

export const metadata: Metadata = { title: "Page content" };

export default async function ContentPage() {
  const pages = await adminContentPages();
  return (
    <>
      <PageHeader
        title="Page content"
        description="Headings and text on the website. Pick a page, click a text to edit it, and choose its tag (H1, H2, H3, H4 or paragraph) in the toolbar."
      />
      {pages ? (
        <ContentEditor pages={pages} />
      ) : (
        <Notice tone="red">
          One setup step is left: the database table for page content does not exist yet. In Supabase, open SQL Editor → New query, paste all of
          supabase/schema.sql from the project, and press Run. It is safe to run again; existing data is kept. Then reload this page.
        </Notice>
      )}
    </>
  );
}
