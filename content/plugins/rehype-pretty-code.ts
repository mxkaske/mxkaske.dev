import rehypePrettyCode, { Options } from "rehype-pretty-code";
import { createCssVariablesTheme } from "shiki";

// One theme whose colours are CSS variables (`--code-*`), so the palette
// lives in app/styles/globals.css next to the site's other tokens.
const theme = createCssVariablesTheme({
  name: "site",
  variablePrefix: "--code-",
  fontStyle: false,
});

const config = {
  // The plugin's types only admit a raw theme; shiki resolves either.
  theme: theme as Options["theme"],
  keepBackground: false,
  onVisitLine(node) {
    // Prevent lines from collapsing in `display: grid` mode, and
    // allow empty lines to be copy/pasted
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node) {
    node.properties.className?.push("highlighted");
  },
  onVisitHighlightedChars(node) {
    node.properties.className = ["word"];
  },
} satisfies Options;

const prettyCode = [rehypePrettyCode, config];

export default prettyCode;
