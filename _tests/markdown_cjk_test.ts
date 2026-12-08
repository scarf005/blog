import { test } from "node:test"
import { VFile } from "vfile"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkRehype from "remark-rehype"
import rehypeStringify from "rehype-stringify"

import { link } from "../markdown_cjk.ts"
import { assertEquals } from "@std/assert"

const text = `[](#한글)`

const toHTML = (): Promise<VFile> =>
	unified()
		.use(remarkParse)
		.use(remarkRehype, { handlers: { link } })
		.use(rehypeStringify)
		.process(
			new VFile({
				cwd: "/home/scarf/repo/blog",
				path: "/home/scarf/repo/blog/markdown_cjk_test.md",
				value: text,
			}),
		)

test("Hast does not normalize CJK", () =>
	toHTML()
		.then((file) => assertEquals(file.value, /*html*/ `<p><a href="#한글"></a></p>`)))
