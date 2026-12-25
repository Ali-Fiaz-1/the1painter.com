// A small, safe formatter for text typed in the dashboard: everything is escaped
// first, then only these forms become tags.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** `pages` maps "type:id" from the page picker to the page's current address. */
export function markdown(src: string, pages: Record<string, string> = {}): string {
  const inline = (s: string) =>
    esc(s)
      .replace(/\[([^\]]+)\]\(([^)\s]+)(?: &quot;([a-z ]*)&quot;)?\)/g, (_, text: string, href: string, flags = "") => {
        const url = href.startsWith("page:") ? pages[href.slice(5)] : href;
        if (!url || !/^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(url)) return text;
        const rel = [flags.includes("nofollow") && "nofollow", flags.includes("sponsored") && "sponsored", flags.includes("new") && "noopener noreferrer"].filter(Boolean).join(" ");
        return `<a href="${url}"${flags.includes("new") ? ' target="_blank"' : ""}${rel ? ` rel="${rel}"` : ""}>${text}</a>`;
      })
      .replace(/!\[([^\]]*)\]/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return src
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split("\n").filter((l) => l.trim());
      if (!lines.length) return "";
      const h = lines[0].match(/^(#{2,6}) (.+)/);
      if (h) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>${lines.length > 1 ? markdown(lines.slice(1).join("\n"), pages) : ""}`;
      if (lines.every((l) => /^[-*] /.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
      if (lines.every((l) => /^\d+\. /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
      if (lines.every((l) => l.startsWith(">"))) return `<blockquote>${inline(lines.map((l) => l.replace(/^> ?/, "")).join(" "))}</blockquote>`;
      if (lines.length > 1 && lines.every((l) => l.startsWith("|"))) {
        const cells = lines.filter((l) => !/^\|[\s:|-]+$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim())));
        const [head, ...body] = cells;
        return `<table><thead><tr>${head.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      }
      return `<p>${lines.map(inline).join("<br>")}</p>`;
    })
    .join("");
}
