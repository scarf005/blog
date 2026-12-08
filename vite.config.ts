import { defineConfig } from "vite-plus"

export default defineConfig({
	fmt: {
		semi: false,
		singleQuote: false,
		useTabs: true,
		tabWidth: 4,
		printWidth: 100,
		proseWrap: "never",
		ignorePatterns: [
			"_site/**",
			"posts/**",
			"assets/**",
			"ingest_output.txt",
			"pnpm-lock.yaml",
		],
	},
	lint: { ignorePatterns: ["node_modules/**", "_site/**", "posts/**", "assets/**"] },
})
