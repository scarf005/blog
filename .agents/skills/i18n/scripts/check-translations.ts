#!/usr/bin/env node

import { glob } from "node:fs/promises"
import { dirname, relative } from "node:path"
import { fileURLToPath } from "node:url"

const RE = /^(?<base>.+?)(?:\.(?<lang>en|ja))?(?<ext>\.mdx?)$/

export type Missing = { name: string; missing: string[] }

export const checkTranslations = (paths: string[]): Missing[] => {
	const parsed = paths.map((p) => {
		const name = p.split("/").pop()!
		const m = RE.exec(name)!
		const dir = dirname(p) === "." ? "" : dirname(p) + "/"
		return { path: p, key: dir + m.groups!.base, lang: m.groups!.lang ?? "ko" }
	})

	const byKey = Object.groupBy(parsed, (x) => x.key)

	return Object.entries(byKey)
		.filter(([, xs]) => xs!.some((x) => x.lang === "ko"))
		.map(([key, xs]) => ({
			name: key,
			missing: ["en", "ja"].filter((l) => !xs!.some((x) => x.lang === l)),
		}))
		.filter((x) => x.missing.length > 0)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const dir = process.argv[2] || "./posts"
	const entries = await Array.fromAsync(glob("**/*.{md,mdx}", { cwd: dir }))
	const paths = entries.map((e) => relative(process.cwd(), `${dir}/${e}`))
	const missing = checkTranslations(paths)

	if (missing.length === 0) {
		console.log("all translated")
		process.exit(0)
	}

	console.table(missing)
	process.exit(1)
}
