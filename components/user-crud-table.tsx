"use client"

import * as React from "react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  CircleCheckIcon,
  CircleMinusIcon,
  ClockIcon,
  EllipsisVerticalIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react"

export type CrudField = {
  key: string
  label: string
  type?: "text" | "email" | "date" | "textarea"
  options?: string[]
  multiple?: boolean
  autoDate?: boolean
  hideFromTable?: boolean
  section?: string
}

export type CrudRow = {
  id: number
  [key: string]: string | number
}

export function UserCrudTable({
  title,
  description,
  entityLabel,
  fields,
  initialRows,
  readOnly = false,
  resetPassword = false,
}: {
  title: string
  description: string
  entityLabel: string
  fields: CrudField[]
  initialRows: CrudRow[]
  readOnly?: boolean
  resetPassword?: boolean
}) {
  const [rows, setRows] = React.useState<CrudRow[]>(initialRows)
  const [search, setSearch] = React.useState("")
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<CrudRow | null>(null)
  const [form, setForm] = React.useState<Record<string, string>>({})
  const [deleteTarget, setDeleteTarget] = React.useState<CrudRow | null>(null)
  const [pageIndex, setPageIndex] = React.useState(0)
  const [pageSize, setPageSize] = React.useState(10)

  const formFields = fields.filter((f) => !f.autoDate)
  const sections = React.useMemo(() => {
    const map = new Map<string, CrudField[]>()
    formFields.forEach((f) => {
      const name = f.section ?? "Details"
      if (!map.has(name)) map.set(name, [])
      map.get(name)!.push(f)
    })
    return Array.from(map.entries())
  }, [formFields])

  const openAdd = () => {
    setEditing(null)
    setForm(
      Object.fromEntries(
        formFields.map((f) => [
          f.key,
          f.multiple ? "" : (f.options?.[0] ?? ""),
        ])
      )
    )
    setDialogOpen(true)
  }

  const openEdit = (row: CrudRow) => {
    setEditing(row)
    setForm(
      Object.fromEntries(
        formFields.map((f) => [f.key, String(row[f.key] ?? "")])
      )
    )
    setDialogOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formFields.some((f) => !form[f.key]?.trim())) {
      toast.error("Please fill in all fields")
      return
    }
    if (editing) {
      setRows((prev) =>
        prev.map((r) => (r.id === editing.id ? { ...r, ...form } : r))
      )
      toast.success(`${entityLabel} updated`)
    } else {
      const today = new Date().toISOString().slice(0, 10)
      const autoDates = Object.fromEntries(
        fields.filter((f) => f.autoDate).map((f) => [f.key, today])
      )
      setRows((prev) => [
        ...prev,
        { id: Math.max(0, ...prev.map((r) => r.id)) + 1, ...form, ...autoDates },
      ])
      toast.success(`${entityLabel} added`)
    }
    setDialogOpen(false)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id))
    toast.success(`${entityLabel} deleted`)
    setDeleteTarget(null)
  }

  const query = search.toLowerCase()
  const filtered = rows.filter((row) =>
    fields.some((f) => String(row[f.key]).toLowerCase().includes(query))
  )
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(pageIndex, pageCount - 1)
  const paged = filtered.slice(
    currentPage * pageSize,
    currentPage * pageSize + pageSize
  )

  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={`Search ${title.toLowerCase()}...`}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPageIndex(0)
              }}
              className="w-56 pl-8"
            />
          </div>
          {!readOnly && (
            <Button size="sm" onClick={openAdd}>
              <PlusIcon data-icon="inline-start" />
              Add {entityLabel}
            </Button>
          )}
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {fields
                .filter((f) => !f.hideFromTable)
                .map((f) => (
                  <TableHead key={f.key}>{f.label}</TableHead>
                ))}
              {!readOnly && <TableHead className="w-10" />}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.length ? (
              paged.map((row) => (
                <TableRow key={row.id}>
                  {fields
                    .filter((f) => !f.hideFromTable)
                    .map((f) => (
                    <TableCell key={f.key}>
                      {f.multiple ? (
                        <div className="flex max-w-60 flex-wrap gap-1">
                          {String(row[f.key] ?? "")
                            .split(", ")
                            .filter(Boolean)
                            .map((value) => (
                              <Badge
                                key={value}
                                variant="outline"
                                className="px-1.5 text-muted-foreground"
                              >
                                {value}
                              </Badge>
                            ))}
                        </div>
                      ) : f.key === "status" ? (
                        <Badge
                          variant="outline"
                          className="px-1.5 text-muted-foreground"
                        >
                          {row.status === "Active" ||
                          row.status === "Published" ? (
                            <CircleCheckIcon className="fill-green-500 dark:fill-green-400" />
                          ) : row.status === "Pending" ||
                            row.status === "Draft" ? (
                            <ClockIcon />
                          ) : (
                            <CircleMinusIcon />
                          )}
                          {row[f.key]}
                        </Badge>
                      ) : (
                        row[f.key]
                      )}
                    </TableCell>
                  ))}
                  {!readOnly && (
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              className="flex size-8 text-muted-foreground data-open:bg-muted"
                              size="icon"
                            />
                          }
                        >
                          <EllipsisVerticalIcon />
                          <span className="sr-only">Open menu</span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem onClick={() => openEdit(row)}>
                            Edit
                          </DropdownMenuItem>
                          {resetPassword && (
                            <DropdownMenuItem
                              onClick={() =>
                                toast.success(
                                  `Password reset link sent to ${row.email}`
                                )
                              }
                            >
                              Reset Password
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => setDeleteTarget(row)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={fields.filter((f) => !f.hideFromTable).length + (readOnly ? 0 : 1)}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between">
        <div className="hidden flex-1 text-sm text-muted-foreground lg:flex">
          {filtered.length} of {rows.length} {title.toLowerCase()}
        </div>
        <div className="flex w-full items-center gap-8 lg:w-fit">
          <div className="hidden items-center gap-2 lg:flex">
            <Label htmlFor="rows-per-page" className="text-sm font-medium">
              Rows per page
            </Label>
            <Select
              value={`${pageSize}`}
              onValueChange={(value) => {
                if (value !== null) {
                  setPageSize(Number(value))
                  setPageIndex(0)
                }
              }}
              items={[5, 10, 20, 30, 50].map((size) => ({
                label: `${size}`,
                value: `${size}`,
              }))}
            >
              <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                <SelectValue placeholder={pageSize} />
              </SelectTrigger>
              <SelectContent side="top">
                <SelectGroup>
                  {[5, 10, 20, 30, 50].map((size) => (
                    <SelectItem key={size} value={`${size}`}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className="flex w-fit items-center justify-center text-sm font-medium">
            Page {currentPage + 1} of {pageCount}
          </div>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => setPageIndex(0)}
              disabled={currentPage === 0}
            >
              <span className="sr-only">Go to first page</span>
              <ChevronsLeftIcon />
            </Button>
            <Button
              variant="outline"
              className="size-8"
              size="icon"
              onClick={() => setPageIndex(currentPage - 1)}
              disabled={currentPage === 0}
            >
              <span className="sr-only">Go to previous page</span>
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="outline"
              className="size-8"
              size="icon"
              onClick={() => setPageIndex(currentPage + 1)}
              disabled={currentPage >= pageCount - 1}
            >
              <span className="sr-only">Go to next page</span>
              <ChevronRightIcon />
            </Button>
            <Button
              variant="outline"
              className="hidden size-8 lg:flex"
              size="icon"
              onClick={() => setPageIndex(pageCount - 1)}
              disabled={currentPage >= pageCount - 1}
            >
              <span className="sr-only">Go to last page</span>
              <ChevronsRightIcon />
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-6xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? `Edit ${entityLabel}` : `Add ${entityLabel}`}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? `Update the details of this ${entityLabel.toLowerCase()}.`
                : `Fill in the details to create a new ${entityLabel.toLowerCase()}.`}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col gap-4"
          >
            <div className="flex flex-col gap-6 overflow-y-auto p-1 -m-1">
            {sections.map(([sectionName, sectionFields]) => (
              <div
                key={sectionName}
                className={
                  sections.length > 1
                    ? "flex flex-col gap-4 rounded-lg border p-4"
                    : "flex flex-col gap-4"
                }
              >
                {sections.length > 1 && (
                  <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                    {sectionName}
                  </h3>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {sectionFields.map((f) => (
                    <div
                      key={f.key}
                      className={`flex flex-col gap-2 ${f.type === "textarea" ? "sm:col-span-2 lg:col-span-3" : ""}`}
                    >
                      <Label htmlFor={`field-${f.key}`}>{f.label}</Label>
                      {f.options && f.multiple ? (
                        <div className="grid grid-cols-2 gap-2">
                          {f.options.map((option) => {
                            const selected = (form[f.key] ?? "")
                              .split(", ")
                              .filter(Boolean)
                            return (
                              <label
                                key={option}
                                className="flex items-center gap-2 text-sm font-normal"
                              >
                                <Checkbox
                                  checked={selected.includes(option)}
                                  onCheckedChange={(checked) => {
                                    const next = checked
                                      ? [...selected, option]
                                      : selected.filter((v) => v !== option)
                                    const ordered = f.options!.filter((o) =>
                                      next.includes(o)
                                    )
                                    setForm((prev) => ({
                                      ...prev,
                                      [f.key]: ordered.join(", "),
                                    }))
                                  }}
                                />
                                {option}
                              </label>
                            )
                          })}
                        </div>
                      ) : f.options ? (
                        <Select
                          value={form[f.key] ?? ""}
                          onValueChange={(value) => {
                            if (value !== null) {
                              setForm((prev) => ({ ...prev, [f.key]: value }))
                            }
                          }}
                          items={f.options.map((o) => ({ label: o, value: o }))}
                        >
                          <SelectTrigger id={`field-${f.key}`} className="w-full">
                            <SelectValue placeholder={`Select ${f.label.toLowerCase()}`} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {f.options.map((o) => (
                                <SelectItem key={o} value={o}>
                                  {o}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      ) : f.type === "textarea" ? (
                        <textarea
                          id={`field-${f.key}`}
                          value={form[f.key] ?? ""}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [f.key]: e.target.value,
                            }))
                          }
                          className="min-h-32 rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder={`Enter ${f.label.toLowerCase()}`}
                        />
                      ) : f.type === "date" ? (
                        <input
                          id={`field-${f.key}`}
                          type="date"
                          value={form[f.key] ?? ""}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [f.key]: e.target.value,
                            }))
                          }
                          className="rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                      ) : (
                        <Input
                          id={`field-${f.key}`}
                          type={f.type ?? "text"}
                          value={form[f.key] ?? ""}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [f.key]: e.target.value,
                            }))
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                {editing ? "Save Changes" : `Add ${entityLabel}`}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {entityLabel.toLowerCase()}?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove{" "}
              <span className="font-medium text-foreground">
                {deleteTarget?.[fields[0].key]}
              </span>
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
