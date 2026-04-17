import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Intercept = {
  id: string
  target: string
  protocol: string
  origin: string
  status: string
}

const intercepts: Intercept[] = [
  { id: "01", target: "TRG-A992-X", protocol: "TCP/IP_V6", origin: "LOC_UNK", status: "INTERCEPTED" },
  { id: "02", target: "TRG-B411-Y", protocol: "UDP_STREAM", origin: "SECTOR_4", status: "SCANNING" },
  { id: "03", target: "TRG-C773-Z", protocol: "ENCRYPT_X", origin: "NULL_RTE", status: "LOST_CONTACT" },
  { id: "04", target: "TRG-D102-W", protocol: "SSH_TUNNEL", origin: "NODE_X9", status: "MONITORING" },
]

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>ACTIVE_INTERCEPTS // PAGE_01</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">#</TableHead>
          <TableHead>TARGET_ID</TableHead>
          <TableHead>PROTOCOL</TableHead>
          <TableHead>ORIGIN</TableHead>
          <TableHead className="text-right">STATUS</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {intercepts.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="text-[10px] text-text-low">{row.id}</TableCell>
            <TableCell className="text-brand-core">{row.target}</TableCell>
            <TableCell>
              <span className="border border-line-soft/40 px-2 py-0.5 text-[10px] text-text-low">
                {row.protocol}
              </span>
            </TableCell>
            <TableCell className="text-xs text-text-low">{row.origin}</TableCell>
            <TableCell className="text-right text-xs text-text-low">{row.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
