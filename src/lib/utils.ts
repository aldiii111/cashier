import { createCn } from "cn/config";

// cn treats unknown text-* as a color, so DESIGN.md's type scale was being
// merged away next to text-foreground. Register the scale as font sizes.
const typeSizes = [
  "display",
  "h1",
  "h2",
  "h3",
  "body",
  "small",
  "label",
  "mono",
];

export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: typeSizes }],
    },
  },
});
