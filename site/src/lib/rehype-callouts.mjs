// Turns GitHub alert blockquotes into styled callout boxes, so lessons stay plain Markdown
// that also renders on GitHub:
//
//   > [!NOTE]          side note: useful, not needed to follow the main path
//   > [!IMPORTANT]     key idea: the one sentence to remember
//   > [!WARNING]       gotcha: a mistake people actually make
//   > [!TIP]           try it: something to poke at on this page
//
// A "deeper dive" is a plain <details> block, which GitHub also renders, so it needs no plugin.

const KINDS = {
  NOTE: { cls: "note", label: "Side note" },
  IMPORTANT: { cls: "key", label: "Key idea" },
  WARNING: { cls: "gotcha", label: "Gotcha" },
  CAUTION: { cls: "gotcha", label: "Gotcha" },
  TIP: { cls: "try", label: "Try it" },
};

const MARKER = /^\s*\[!(\w+)\]\s*/;

function firstParagraph(node) {
  return node.children.find((c) => c.type === "element" && c.tagName === "p");
}

function visit(node) {
  if (!node.children) return;
  node.children.forEach((child, i) => {
    if (child.type === "element" && child.tagName === "blockquote") {
      const p = firstParagraph(child);
      const text = p?.children[0];
      const m = text?.type === "text" ? MARKER.exec(text.value) : null;
      const kind = m && KINDS[m[1].toUpperCase()];
      if (kind) {
        text.value = text.value.slice(m[0].length);
        // Drop the line break GitHub expects after the marker.
        if (text.value === "" && p.children[1]?.type === "text" && p.children[1].value.startsWith("\n")) {
          p.children[1].value = p.children[1].value.slice(1);
        }
        node.children[i] = {
          type: "element",
          tagName: "aside",
          properties: { className: ["callout", `callout-${kind.cls}`] },
          children: [
            { type: "element", tagName: "p", properties: { className: ["callout-label"] }, children: [{ type: "text", value: kind.label }] },
            ...child.children,
          ],
        };
        return;
      }
    }
    visit(child);
  });
}

export default function rehypeCallouts() {
  return (tree) => visit(tree);
}
