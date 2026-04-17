import fs from "node:fs"
import path from "node:path"

import { compileMDX } from "next-mdx-remote/rsc"
import rehypePrettyCode, {
  type Options as RehypePrettyCodeOptions,
} from "rehype-pretty-code"

import { getMDXComponents } from "@/mdx-components"

const DOCS_ROOT = path.join(process.cwd(), "content/docs")

const prettyCodeOptions: RehypePrettyCodeOptions = {
  theme: "github-dark-default",
  keepBackground: false,
  defaultLang: "tsx",
}

type MetaFile = {
  title: string
  pages: string[]
}

export type DocsFrontmatter = {
  title?: string
  description?: string
}

export type DocsNavItem =
  | {
      type: "page"
      title: string
      href: string
      slug: string[]
    }
  | {
      type: "folder"
      title: string
      slug: string[]
      children: DocsNavItem[]
    }

type DocsFolderNavItem = Extract<DocsNavItem, { type: "folder" }>

function readJsonFile<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T
}

function formatLabel(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function parseFrontmatter(source: string) {
  if (!source.startsWith("---\n")) {
    return { frontmatter: {} as DocsFrontmatter, content: source }
  }

  const end = source.indexOf("\n---\n", 4)
  if (end === -1) {
    return { frontmatter: {} as DocsFrontmatter, content: source }
  }

  const raw = source.slice(4, end)
  const content = source.slice(end + 5)
  const frontmatter: DocsFrontmatter = {}

  for (const line of raw.split("\n")) {
    const separator = line.indexOf(":")
    if (separator === -1) continue

    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, "")

    if (key === "title" || key === "description") {
      frontmatter[key] = value
    }
  }

  return { frontmatter, content }
}

function getDocFilePath(slug: string[]) {
  const relative = slug.length === 0 ? "index" : slug.join("/")
  return path.join(DOCS_ROOT, `${relative}.mdx`)
}

function docExists(slug: string[]) {
  return fs.existsSync(getDocFilePath(slug))
}

function readDocFrontmatter(slug: string[]) {
  const filePath = getDocFilePath(slug)
  const source = fs.readFileSync(filePath, "utf8")
  return parseFrontmatter(source).frontmatter
}

function buildNavigation(dirSegments: string[] = []): DocsFolderNavItem {
  const dirPath = path.join(DOCS_ROOT, ...dirSegments)
  const metaPath = path.join(dirPath, "meta.json")
  const meta = readJsonFile<MetaFile>(metaPath)

  const children = meta.pages.flatMap<DocsNavItem>((entry) => {
    const nextSegments = [...dirSegments, entry]
    const filePath = path.join(DOCS_ROOT, ...dirSegments, `${entry}.mdx`)
    const folderMetaPath = path.join(DOCS_ROOT, ...nextSegments, "meta.json")

    if (fs.existsSync(filePath)) {
      const frontmatter = readDocFrontmatter(nextSegments)

      return [
        {
          type: "page",
          title: frontmatter.title || formatLabel(entry),
          href:
            entry === "index" && dirSegments.length === 0
              ? "/docs"
              : `/docs/${nextSegments.join("/")}`,
          slug: nextSegments[0] === "index" ? [] : nextSegments,
        },
      ]
    }

    if (fs.existsSync(folderMetaPath)) {
      return [buildNavigation(nextSegments)]
    }

    return []
  })

  return {
    type: "folder",
    title: meta.title,
    slug: dirSegments,
    children,
  }
}

export function getDocsNavigation() {
  return buildNavigation([]).children
}

export function getAllDocsParams() {
  const pages: { slug?: string[] }[] = []

  function visit(items: DocsNavItem[]) {
    for (const item of items) {
      if (item.type === "page") {
        pages.push(item.slug.length > 0 ? { slug: item.slug } : {})
      } else {
        visit(item.children)
      }
    }
  }

  visit(getDocsNavigation())
  return pages
}

export async function getDocPage(slug?: string[]) {
  const normalized = slug ?? []

  if (!docExists(normalized)) {
    return null
  }

  const source = fs.readFileSync(getDocFilePath(normalized), "utf8")
  const { content, frontmatter } = await compileMDX<DocsFrontmatter>({
    source,
    components: getMDXComponents({}),
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
      },
    },
  })

  return {
    content,
    slug: normalized,
    href: normalized.length === 0 ? "/docs" : `/docs/${normalized.join("/")}`,
    title: frontmatter.title || formatLabel(normalized.at(-1) || "docs"),
    description: frontmatter.description || "",
  }
}
