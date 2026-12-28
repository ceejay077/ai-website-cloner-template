import sanitizeHtml from "sanitize-html";

// Article HTML written in the admin's rich-text editor. It is cleaned on save and again before
// it is rendered on the public site, so only the formatting the editor can produce survives.

const ALIGN = { "text-align": [/^(left|right|center|justify)$/] };
const WIDTH = [/^\d+(\.\d+)?px$/];

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "h2", "h3", "h4", "strong", "em", "u", "s", "a", "ul", "ol", "li", "blockquote", "hr", "img",
    "table", "colgroup", "col", "thead", "tbody", "tr", "th", "td",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "title"],
    p: ["style"],
    h2: ["style"],
    h3: ["style"],
    h4: ["style"],
    table: ["style"],
    col: ["style"],
    th: ["colspan", "rowspan", "colwidth", "style"],
    td: ["colspan", "rowspan", "colwidth", "style"],
  },
  allowedStyles: {
    p: ALIGN,
    h2: ALIGN,
    h3: ALIGN,
    h4: ALIGN,
    th: ALIGN,
    td: ALIGN,
    table: { "min-width": WIDTH, width: WIDTH },
    col: { "min-width": WIDTH, width: WIDTH },
  },
  allowedSchemes: ["https", "http", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https", "http"] },
  allowProtocolRelative: false,
  transformTags: {
    h1: "h2",
    b: "strong",
    i: "em",
    strike: "s",
    a: (tagName, attribs) => {
      const blank = attribs.target === "_blank";
      return {
        tagName,
        attribs: { href: attribs.href ?? "", ...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {}) },
      };
    },
  },
  exclusiveFilter: (frame) => frame.tag === "img" && !frame.attribs.src,
};

export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, OPTIONS).trim();
}

/** Clean HTML for the public page; wide tables scroll sideways on phones instead of overflowing. */
export function renderArticleHtml(html: string): string {
  return sanitizeArticleHtml(html).replace(/<table\b/g, '<div class="table-wrap"><table').replace(/<\/table>/g, "</table></div>");
}
