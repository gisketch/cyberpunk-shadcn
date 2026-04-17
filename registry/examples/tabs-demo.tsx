"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="primary" className="w-full max-w-xl">
      <TabsList>
        <TabsTrigger value="primary">PRIMARY_DAT</TabsTrigger>
        <TabsTrigger value="meta">META_LOG</TabsTrigger>
        <TabsTrigger value="raw">RAW_DUMP</TabsTrigger>
      </TabsList>
      <TabsContent
        value="primary"
        className="pt-4 text-xs text-text-low font-heading uppercase tracking-widest"
      >
        Primary dataset — live capture feed, lowest latency, unfiltered.
      </TabsContent>
      <TabsContent
        value="meta"
        className="pt-4 text-xs text-text-low font-heading uppercase tracking-widest"
      >
        Meta-log — structured annotations layered over the primary stream.
      </TabsContent>
      <TabsContent
        value="raw"
        className="pt-4 text-xs text-text-low font-heading uppercase tracking-widest"
      >
        Raw dump — byte-level archive for forensic replay.
      </TabsContent>
    </Tabs>
  )
}


