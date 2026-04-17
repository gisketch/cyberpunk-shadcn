"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  DataTable,
  DataTableFooter,
  DataTableHeader,
  DataTableIndicator,
  DataTableTitle,
} from "@/components/ui/data-table"
import {
  Pagination,
  PaginationControls,
  PaginationIndicator,
  PaginationInfo,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Row = {
  id: string
  target: string
  strength: number
  protocol: string
  origin: string
  status: "INTERCEPTED" | "SCANNING" | "LOST_CONTACT" | "MONITORING"
  tone: "brand" | "neutral" | "alert"
}

const rows: Row[] = [
  {
    id: "01",
    target: "TRG-A992-X",
    strength: 92,
    protocol: "TCP/IP_V6",
    origin: "LOC_UNK",
    status: "INTERCEPTED",
    tone: "brand",
  },
  {
    id: "02",
    target: "TRG-B411-Y",
    strength: 45,
    protocol: "UDP_STREAM",
    origin: "SECTOR_4",
    status: "SCANNING",
    tone: "neutral",
  },
  {
    id: "03",
    target: "TRG-C773-Z",
    strength: 0,
    protocol: "ENCRYPT_X",
    origin: "NULL_RTE",
    status: "LOST_CONTACT",
    tone: "alert",
  },
  {
    id: "04",
    target: "TRG-D102-W",
    strength: 78,
    protocol: "SSH_TUNNEL",
    origin: "NODE_X9",
    status: "MONITORING",
    tone: "neutral",
  },
]

const BAR_PATTERNS: Record<Row["tone"], number[]> = {
  brand: [40, 60, 90, 100, 95, 80, 20],
  neutral: [20, 30, 50, 45, 30, 20, 10],
  alert: [10, 5, 5, 5, 5, 5, 5],
}

function SignalBars({ tone, strength }: { tone: Row["tone"]; strength: number }) {
  const pattern = BAR_PATTERNS[tone]
  const barColor = (h: number) => {
    if (tone === "alert") return h > 8 ? "bg-signal-alert/20" : "bg-line-soft/10"
    if (tone === "neutral") return h >= 50 ? "bg-brand-core/60" : "bg-line-soft"
    if (h >= 90) return "bg-brand-core"
    if (h >= 60) return "bg-brand-core/80"
    return "bg-brand-core/50"
  }

  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "w-8 text-xs",
          tone === "alert" ? "text-signal-alert" : "text-text-low"
        )}
      >
        {strength}%
      </span>
      <div className="flex h-2 w-16 items-end gap-px">
        {pattern.map((h, i) => (
          <div
            key={i}
            className={cn("w-1", barColor(h))}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  )
}

function StatusCell({ row }: { row: Row }) {
  const isBrand = row.tone === "brand"
  const isAlert = row.tone === "alert"
  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={cn(
          "font-heading text-xs",
          isBrand && "text-brand-core",
          isAlert && "text-signal-alert",
          !isBrand && !isAlert && "text-text-low"
        )}
      >
        {row.status}
      </span>
      <span
        className={cn(
          "size-2",
          isBrand && "bg-brand-core shadow-[0_0_8px_var(--brand-core)]",
          isAlert && "bg-signal-alert",
          !isBrand && !isAlert && "bg-line-soft"
        )}
      />
    </div>
  )
}

export default function DataTableDemo() {
  return (
    <DataTable>
      <DataTableHeader>
        <DataTableTitle moduleId="MOD_01">GLOBAL_INTERCEPTS</DataTableTitle>
        <DataTableIndicator level={2} />
      </DataTableHeader>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-12" />
            <TableHead>TARGET_ID</TableHead>
            <TableHead>SIGNAL_STRENGTH</TableHead>
            <TableHead>PROTOCOL</TableHead>
            <TableHead>ORIGIN</TableHead>
            <TableHead className="text-right">STATUS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const isAlert = row.tone === "alert"
            return (
              <TableRow
                key={row.id}
                className={cn(isAlert && "bg-signal-alert/5")}
              >
                <TableCell
                  className={cn(
                    "text-[10px]",
                    isAlert ? "text-signal-alert" : "text-text-low"
                  )}
                >
                  {row.id}
                </TableCell>
                <TableCell
                  className={cn(
                    isAlert
                      ? "text-signal-alert"
                      : row.tone === "brand"
                        ? "text-brand-core"
                        : "text-text-high group-hover/row:text-brand-core transition-colors"
                  )}
                >
                  {row.target}
                </TableCell>
                <TableCell>
                  <SignalBars tone={row.tone} strength={row.strength} />
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "border px-2 py-0.5 text-[10px]",
                      row.tone === "brand" &&
                        "border-brand-core/30 bg-brand-core/5 text-brand-core",
                      isAlert && "border-signal-alert/50 text-signal-alert",
                      row.tone === "neutral" &&
                        "border-line-soft text-text-low"
                    )}
                  >
                    {row.protocol}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-text-low">
                  {row.origin}
                </TableCell>
                <TableCell className="text-right">
                  <StatusCell row={row} />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <DataTableFooter>
        <PaginationInfo>SHOWING_ROWS_1_TO_4_OF_1024</PaginationInfo>
        <Pagination>
          <PaginationIndicator page={1} total={256} />
          <PaginationControls>
            <PaginationPrevious />
            <PaginationNext active />
          </PaginationControls>
        </Pagination>
      </DataTableFooter>
    </DataTable>
  )
}
