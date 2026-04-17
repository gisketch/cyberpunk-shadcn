import * as React from "react"
import fs from "node:fs"
import path from "node:path"

interface ComponentSourceProps {
  name: string
}

export function ComponentSource({ name }: ComponentSourceProps) {
  let sourceCode = ""

  try {
    const sourcePath = path.join(process.cwd(), `components/ui/${name}.tsx`)
    sourceCode = fs.readFileSync(sourcePath, "utf-8")
  } catch (error) {
    console.error(`Failed to read source: ${name}`, error)
  }

  return (
    <div className="not-prose my-6">
      <div className="border rounded-lg">
        <pre className="overflow-x-auto p-4 text-sm">
          <code>{sourceCode || "Source code not available"}</code>
        </pre>
      </div>
    </div>
  )
}
