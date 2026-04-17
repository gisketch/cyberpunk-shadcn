"use client"

import * as React from "react"

import {
  Pagination,
  PaginationButton,
  PaginationControls,
  PaginationIndicator,
  PaginationInfo,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const TOTAL_PAGES = 8

export default function PaginationDemo() {
  const [page, setPage] = React.useState(3)

  return (
    <div className="flex w-full flex-col gap-6">
      <Pagination className="justify-between">
        <PaginationInfo>SHOWING_ROWS_17_TO_24_OF_1024</PaginationInfo>
        <div className="flex items-center gap-4">
          <PaginationIndicator page={page} total={TOTAL_PAGES} />
          <PaginationControls>
            <PaginationPrevious
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            />
            {[1, 2, 3, 4, 5].map((n) => (
              <PaginationButton
                key={n}
                active={n === page}
                onClick={() => setPage(n)}
              >
                {n}
              </PaginationButton>
            ))}
            <PaginationNext
              onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
              disabled={page === TOTAL_PAGES}
            />
          </PaginationControls>
        </div>
      </Pagination>
    </div>
  )
}
