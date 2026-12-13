import rehypeAutolinkHeadings from "rehype-autolink-headings";

// Styled by `.heading-anchor` in app/styles/globals.css, which renders the `##`
// prefix. Hidden from assistive tech and the tab order: the heading itself
// already carries the text.
const autolinkHeadings = [
  rehypeAutolinkHeadings,
  {
    behavior: "prepend",
    properties: {
      className: ["heading-anchor"],
      ariaHidden: true,
      tabIndex: -1,
    },
  },
];

export default autolinkHeadings;
