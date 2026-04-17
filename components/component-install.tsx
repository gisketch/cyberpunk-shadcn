import * as React from "react"

interface ComponentInstallProps {
  name: string
}

export function ComponentInstall({ name }: ComponentInstallProps) {
  const command = `bunx shadcn@latest add https://cyberpunk-ui.example.com/r/${name}.json`

  return (
    <div className="not-prose my-6">
      <div className="border rounded-lg bg-muted/50 p-4">
        <pre className="text-sm">
          <code>{command}</code>
        </pre>
      </div>
    </div>
  )
}
