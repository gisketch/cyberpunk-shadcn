import * as React from "react"
import fs from "node:fs"
import path from "node:path"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ComponentPreviewProps {
  name: string
}

export async function ComponentPreview({ name }: ComponentPreviewProps) {
  let Demo: React.ComponentType | null = null
  let sourceCode = ""

  try {
    const demoModule = await import(`@/registry/examples/${name}`)
    Demo = demoModule.default
  } catch (error) {
    console.error(`Failed to load demo: ${name}`, error)
  }

  try {
    const sourcePath = path.join(process.cwd(), `registry/examples/${name}.tsx`)
    sourceCode = fs.readFileSync(sourcePath, "utf-8")
  } catch (error) {
    console.error(`Failed to read source: ${name}`, error)
  }

  return (
    <Tabs defaultValue="preview" className="not-prose my-6">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="border rounded-lg p-6">
        {Demo ? <Demo /> : <p className="text-muted-foreground">Preview not available</p>}
      </TabsContent>
      <TabsContent value="code" className="border rounded-lg">
        <pre className="overflow-x-auto p-4 text-sm">
          <code>{sourceCode || "Source code not available"}</code>
        </pre>
      </TabsContent>
    </Tabs>
  )
}
