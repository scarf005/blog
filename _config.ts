import lume from "@lumeland/lume"

import relativeUrls from "@lumeland/plugin-relative-urls"
import resolveUrls from "@lumeland/plugin-resolve-urls"
import codeHighlight from "@lumeland/plugin-code-highlight"
import multilanguage from "@lumeland/plugin-multilanguage"

import jsx from "@lumeland/plugin-jsx"
import mdx from "@lumeland/plugin-mdx"
import redirects from "@lumeland/plugin-redirects"

import remark from "@lumeland/plugin-remark"
import rehypeSlug from "rehype-slug"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import { link } from "./markdown_cjk.ts"
import { copyButton } from "./copy_button.ts"
import { isNakedCssDay } from "./_components/naked_css.tsx"
import { autoId } from "./auto_id.ts"

const mdOption = {
	rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
	rehypeOptions: { handlers: { link } },
} satisfies Parameters<typeof remark>[0]

const site = lume({ prettyUrls: false, watcher: { ignore: [".metals", ".git"] } })

site.copy([".css"])
	.copy("assets")
	.ignore("./README.md", "AGENTS.md", "vite.config.ts")
	.data("layout", "post.tsx")

site.add([".webp", ".svg", ".ico", ".png", ".jpg", ".jpeg", ".webm", ".mp4"])

site.use(jsx())
	.use(remark(mdOption))
	.use(mdx(mdOption))
	.use(codeHighlight())
	.use(resolveUrls())
	.use(redirects())
	.use(relativeUrls())
	.use(autoId({ languages: ["ko", "en", "ja"] }))
	.use(
		multilanguage({
			languages: ["ko", "en", "ja"],
			defaultLanguage: "ko",
		}),
	)

if (!isNakedCssDay(new Date())) {
	site.use(copyButton())
}

export default site
