"use client";

import { createColumnHelper, type Column } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import { type DataTableFeatures } from "./data-table-features";

export type ProductTableType = {
  id: number;
  sku: string;
  title: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
};

// Fields of ProductTableType that the search bar can filter on.
export const filterFields: { key: keyof ProductTableType; label: string }[] = [
  { key: "title", label: "Name" },
  { key: "sku", label: "SKU" },
  { key: "price", label: "Price" },
  { key: "stock", label: "Stock Amount" },
];

function SortHeader({
  column,
  label,
}: {
  column: Pick<
    Column<DataTableFeatures, ProductTableType>,
    "getIsSorted" | "getToggleSortingHandler"
  >;
  label: string;
}) {
  const sorted = column.getIsSorted();
  const Icon =
    sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`Sort by ${label}`}
      onClick={column.getToggleSortingHandler()}
    >
      {label}
      <Icon />
    </Button>
  );
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ProductTableType>();

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <input
        type="checkbox"
        aria-label="Select all rows on this page"
        className="size-4 accent-primary"
        checked={table.getIsAllPageRowsSelected()}
        ref={(input) => {
          if (input) {
            input.indeterminate =
              !table.getIsAllPageRowsSelected() &&
              table.getIsSomePageRowsSelected();
          }
        }}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        aria-label={`Select ${row.original.title}`}
        className="size-4 accent-primary"
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  }),
  columnHelper.accessor("sku", {
    header: ({ column }) => <SortHeader column={column} label="SKU" />,
    sortFn: "alphanumeric",
    filterFn: "includesString",
  }),
  columnHelper.accessor("images", {
    header: "Image",
    cell: ({ row }) => {
      const src = row.original.images[0];

      return src ? (
        <Image
          src={src}
          alt={row.original.title}
          width={48}
          height={48}
          className="size-12 rounded-md object-cover"
        />
      ) : null;
    },
  }),
  columnHelper.accessor("title", {
    header: ({ column }) => <SortHeader column={column} label="Name" />,
    sortFn: "text",
    filterFn: "includesString",
  }),
  columnHelper.accessor("price", {
    header: ({ column }) => <SortHeader column={column} label="Price" />,
    sortFn: "basic",
    filterFn: "includesString",
    cell: ({ row }) => `$${row.original.price.toFixed(2)}`,
  }),
  columnHelper.accessor("category", {
    header: ({ column }) => <SortHeader column={column} label="Category" />,
    sortFn: "text",
    // Exact match, so one category never matches part of another.
    filterFn: (row, columnId, value) => row.getValue(columnId) === value,
  }),
  columnHelper.accessor("stock", {
    header: ({ column }) => <SortHeader column={column} label="Stock Amount" />,
    sortFn: "basic",
    filterFn: "includesString",
  }),
]);
