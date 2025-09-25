import {
  defineConfig,
  defineDocs,
  frontmatterSchema,
  metaSchema,
  remarkInclude,
} from "fumadocs-mdx/config";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: frontmatterSchema,
  },
  meta: {
    schema: metaSchema,
    files: ["**/*.json"],
  },
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkInclude],
  },
});
