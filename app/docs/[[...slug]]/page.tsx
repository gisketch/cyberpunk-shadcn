import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getAllDocsParams, getDocPage } from "@/lib/docs"

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params
  const page = await getDocPage(slug)

  if (!page) {
    notFound()
  }

  return (
    <article className="cp-docs-content">
      <header className="mb-8 space-y-3 border-b border-line-soft/15 pb-6">
        <p className="cp-tactical-label text-[10px] text-text-low">
          {page.slug.length === 0
            ? "overview"
            : page.slug.join(" / ").replace(/-/g, "_")}
        </p>
        <h1 className="text-4xl font-black uppercase tracking-tight text-text-high">
          {page.title}
        </h1>
        {page.description ? (
          <p className="max-w-3xl text-base text-text-low">{page.description}</p>
        ) : null}
      </header>

      <div className="cp-docs-prose">{page.content}</div>
    </article>
  )
}

export async function generateStaticParams() {
  return getAllDocsParams()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = await getDocPage(slug)

  if (!page) {
    notFound()
  }

  return {
    title: page.title,
    description: page.description,
  }
}
