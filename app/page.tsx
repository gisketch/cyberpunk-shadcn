import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-5xl px-6 py-6 flex items-center justify-between">
        <div />
        <ThemeToggle />
      </header>
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="mx-auto max-w-2xl text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tight">
              cyberpunk-ui
            </h1>
            <p className="text-xl text-muted-foreground">
              React component library built on shadcn foundation. Base UI primitives + Tailwind v4.
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <Link href="/docs">
              <Button size="lg">View Documentation</Button>
            </Link>
            <Link href="/docs/installation">
              <Button variant="outline" size="lg">Get Started</Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

