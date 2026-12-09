"use client";

import { useState, useTransition } from "react";
import { useTable } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { deleteProducts, updateProduct } from "./actions";
import { columns, filterFields, type ProductTableType } from "./column";
import { features } from "./data-table-features";

const selectClass =
  "h-8 rounded-lg border border-input bg-background px-2.5 text-sm";

export function DataTable({ data }: { data: ProductTableType[] }) {
  // Local copy, so update and delete show without a reload.
  const [products, setProducts] = useState(data);
  const [dialog, setDialog] = useState<{
    type: "update" | "delete";
    ids: number[];
  } | null>(null);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
    // Setting the first page for pagination
  const table = useTable({
    features,
    data: products,
    columns,
    getRowId: (row) => String(row.id),
    // Keep the current page after update.
    autoResetPageIndex: false,
    initialState: {
        pagination: {pageIndex:0, pageSize:12},
    },
  });

  const [filterField, setFilterField] = useState(filterFields[0]);
  const search =
    (table.getColumn(filterField.key)?.getFilterValue() as string) ?? "";
  const category =
    (table.getColumn("category")?.getFilterValue() as string) ?? "";
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].sort();

  function applyFilter(key: string, value: string) {
    table.getColumn(key)?.setFilterValue(value || undefined);
    table.setPageIndex(0);
  }

  const selectedIds = Object.keys(table.state.rowSelection);

  // Products the open dialog acts on.
  const targets = products.filter((product) => dialog?.ids.includes(product.id));

  function openDialog(type: "update" | "delete", ids: number[]) {
    setError("");
    setDialog({ type, ids });
  }

  function handleDelete() {
    startTransition(async () => {
      try {
        const ids = targets.map((product) => product.id);
        await deleteProducts(ids);
        setProducts((previous) =>
          previous.filter((product) => !ids.includes(product.id)),
        );
        table.resetRowSelection();
        table.setPageIndex(0);
        setDialog(null);
      } catch {
        setError("Delete failed. Try again.");
      }
    });
  }

  function handleUpdate(formData: FormData) {
    const { id } = targets[0];
    const values = {
      title: String(formData.get("title")),
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      category: String(formData.get("category")),
    };

    startTransition(async () => {
      try {
        await updateProduct(id, values);
        setProducts((previous) =>
          previous.map((product) =>
            product.id === id ? { ...product, ...values } : product,
          ),
        );
        setDialog(null);
      } catch {
        setError("Update failed. Check the values and try again.");
      }
    });
  }

  return (
    <div className="space-y-4">
    <div className="flex flex-wrap items-center gap-2">
      <Input
        type="search"
        aria-label={`Search by ${filterField.label}`}
        placeholder={`Search by ${filterField.label}...`}
        className="max-w-xs"
        value={search}
        onChange={(event) => applyFilter(filterField.key, event.target.value)}
      />
      <select
        aria-label="Search field"
        className={selectClass}
        value={filterField.key}
        onChange={(event) => {
          const next = filterFields.find(
            (field) => field.key === event.target.value,
          )!;
          applyFilter(filterField.key, "");
          applyFilter(next.key, search);
          setFilterField(next);
        }}
      >
        {filterFields.map((field) => (
          <option key={field.key} value={field.key}>
            {field.label}
          </option>
        ))}
      </select>
      <select
        aria-label="Filter by category"
        className={selectClass}
        value={category}
        onChange={(event) => applyFilter("category", event.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
      {selectedIds.length > 0 && (
        <Button
          variant="destructive"
          className="ml-auto"
          onClick={() => openDialog("delete", selectedIds.map(Number))}
        >
          Delete {selectedIds.length} selected
        </Button>
      )}
    </div>
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                );
              })}
              <TableHead>Actions</TableHead>
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Update ${row.original.title}`}
                    onClick={() => openDialog("update", [row.original.id])}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon-sm"
                    aria-label={`Delete ${row.original.title}`}
                    onClick={() => openDialog("delete", [row.original.id])}
                  >
                    <Trash2 />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length + 1} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {table.state.pagination.pageIndex + 1} of{" "}
          {Math.max(table.getPageCount(), 1)}
        </p>
        <div className="flex gap-2">
          <select
            aria-label="Rows per page"
            className={selectClass}
            value={table.state.pagination.pageSize}
            onChange={(event) =>
              table.setPageSize(Number(event.target.value))
            }
          >
            {[12, 24, 48].map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>

      <Dialog
        open={dialog !== null}
        onOpenChange={(open) => !open && setDialog(null)}
      >
        <DialogContent>
          {dialog?.type === "delete" && (
            <>
              <DialogHeader>
                <DialogTitle>Delete {targets.length} product(s)?</DialogTitle>
                <DialogDescription>
                  {targets.map((product) => product.title).slice(0, 3).join(", ")}
                  {targets.length > 3 && ", ..."}
                </DialogDescription>
              </DialogHeader>
              {error && <p className="text-destructive">{error}</p>}
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialog(null)}>
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  disabled={isPending}
                  onClick={handleDelete}
                >
                  {isPending ? "Deleting..." : "Delete"}
                </Button>
              </DialogFooter>
            </>
          )}
          {dialog?.type === "update" && targets[0] && (
            <form
              className="grid gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                handleUpdate(new FormData(event.currentTarget));
              }}
            >
              <DialogHeader>
                <DialogTitle>Update product</DialogTitle>
                <DialogDescription>{targets[0].sku}</DialogDescription>
              </DialogHeader>
              <label className="grid gap-1">
                Name
                <Input name="title" defaultValue={targets[0].title} required />
              </label>
              <label className="grid gap-1">
                Price
                <Input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  defaultValue={targets[0].price}
                  required
                />
              </label>
              <label className="grid gap-1">
                Stock Amount
                <Input
                  name="stock"
                  type="number"
                  min="0"
                  step="1"
                  defaultValue={targets[0].stock}
                  required
                />
              </label>
              <label className="grid gap-1">
                Category
                <select
                  name="category"
                  className={selectClass}
                  defaultValue={targets[0].category}
                >
                  {categories.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              {error && <p className="text-destructive">{error}</p>}
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialog(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Saving..." : "Save"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
