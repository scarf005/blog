import { test } from "node:test"
import { assertEquals } from "@std/assert"
import { checkTranslations } from "./check-translations.ts"

test("all translated - returns empty", () => {
	const result = checkTranslations(["post.md", "post.en.md", "post.ja.md"])
	assertEquals(result, [])
})

test("missing en", () => {
	const result = checkTranslations(["post.md", "post.ja.md"])
	assertEquals(result, [{ name: "post", missing: ["en"] }])
})

test("missing ja", () => {
	const result = checkTranslations(["post.md", "post.en.md"])
	assertEquals(result, [{ name: "post", missing: ["ja"] }])
})

test("missing both", () => {
	const result = checkTranslations(["post.md"])
	assertEquals(result, [{ name: "post", missing: ["en", "ja"] }])
})

test("nested dirs - groups by key", () => {
	const result = checkTranslations([
		"dir/post.md",
		"dir/post.en.md",
		"dir/post.ja.md",
		"other.md",
	])
	assertEquals(result, [{ name: "other", missing: ["en", "ja"] }])
})

test("mdx extension", () => {
	const result = checkTranslations(["post.mdx", "post.en.mdx"])
	assertEquals(result, [{ name: "post", missing: ["ja"] }])
})

test("no files - returns empty", () => {
	const result = checkTranslations([])
	assertEquals(result, [])
})

test("multiple missing", () => {
	const result = checkTranslations([
		"a.md",
		"b.md",
		"b.en.md",
	])
	assertEquals(result, [
		{ name: "a", missing: ["en", "ja"] },
		{ name: "b", missing: ["ja"] },
	])
})

test("ignores non-korean base", () => {
	const result = checkTranslations(["post.en.md", "post.ja.md"])
	assertEquals(result, [])
})
