import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const content = new URL("../src/content/", import.meta.url);

// MDX removes up to two leading spaces from every line of a multi-line attribute,
// so an example written flush with its markup loses one level of indentation on the page.
test("multi-line examples keep their indentation after MDX strips the attribute indent", () => {
  for (const file of readdirSync(content).filter(name => name.endsWith(".mdx"))) {
    const source = readFileSync(new URL(file, content), "utf8").replace(/\r\n/g, "\n");
    for (const [, example] of source.matchAll(/code=\{`([\s\S]*?)`\}/g)) {
      const flush = example.split("\n").slice(1).filter(line => line.trim() && !line.startsWith("  "));
      assert.deepEqual(flush, [], `${file}: indent the example by two spaces`);
    }
  }
});
