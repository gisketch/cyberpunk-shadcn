import type { MDXComponents } from "mdx/types"
import { ComponentPreview } from "@/components/component-preview"
import { ComponentSource } from "@/components/component-source"
import { ComponentInstall } from "@/components/component-install"

export function getMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ComponentPreview,
    ComponentSource,
    ComponentInstall,
    ...components,
  }
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return getMDXComponents(components)
}
