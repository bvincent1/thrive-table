import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";
import type { SortingState, ColumnDef } from "@tanstack/react-table";
import moment from "moment";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";

import users from "../assets/fake_data.json";

import "./UsersTable.css";

export type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  registered: Date;
};

const initialData: Person[] = users.map((u) => ({
  ...u,
  registered: moment(u.registered).toDate(),
}));

const columns: ColumnDef<Person>[] = [
  {
    header: "Full Name",
    cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
    accessorFn: (row) => `${row.firstName} ${row.lastName}`,
    enableSorting: true,
  },
  {
    header: "Email",
    accessorKey: "email",
    enableSorting: true,
  },
  {
    header: "City",
    accessorKey: "city",
    enableSorting: true,
  },
  {
    header: "Days Registered",
    cell: ({ row }) => moment().diff(moment(row.original.registered), "days"),
    accessorFn: (row) => row.registered,
    enableSorting: true,
    sortingFn: (rowA, rowB) => {
      // Sort by date ascending/descending
      const a = rowA.original.registered.getTime();
      const b = rowB.original.registered.getTime();
      return a === b ? 0 : a > b ? 1 : -1;
    },
  },
];

export function BasicTable() {
  const [data, setData] = useState<Person[]>(initialData);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pageSize] = useState(20);
  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: "includesString",
  });

  function handleDragEnd(result: DropResult) {
    if (!result.destination) return;
    const srcIdx = result.source.index;
    const destIdx = result.destination.index;
    if (srcIdx === destIdx) return;
    const updated = Array.from(data);
    const [removed] = updated.splice(srcIdx, 1);
    updated.splice(destIdx, 0, removed);
    setData(updated);
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 12,
        }}
      >
        <input
          type="text"
          placeholder="Search by name..."
          value={table.getState().globalFilter}
          onChange={(e) => table.setGlobalFilter(String(e.target.value))}
          style={{
            padding: 8,
            borderRadius: 4,
            border: "1px solid #ccc",
            minWidth: 200,
          }}
        />
      </div>
      <div className="table-container">
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}></th>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sortDir = header.column.getIsSorted();
                  return (
                    <th
                      key={header.id}
                      style={{
                        cursor: canSort ? "pointer" : undefined,
                        userSelect: "none",
                      }}
                      onClick={
                        canSort
                          ? header.column.getToggleSortingHandler()
                          : undefined
                      }
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                      {canSort && (
                        <span style={{ marginLeft: 4 }}>
                          {sortDir === "asc"
                            ? "▲"
                            : sortDir === "desc"
                              ? "▼"
                              : ""}
                        </span>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <Droppable droppableId="table-body" direction="vertical">
            {(provided) => (
              <tbody ref={provided.innerRef} {...provided.droppableProps}>
                {table.getRowModel().rows.map((row, idx) => (
                  <Draggable
                    isDragDisabled={sorting.length > 0}
                    key={row.id}
                    draggableId={row.id}
                    index={idx}
                  >
                    {(provided, snapshot) => (
                      <tr
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        style={{
                          ...provided.draggableProps.style,
                          background: snapshot.isDragging
                            ? "#e0f7fa"
                            : undefined,
                        }}
                      >
                        <td
                          {...provided.dragHandleProps}
                          style={{
                            cursor:
                              sorting.length === 0 ? "grab" : "not-allowed",
                            border: "1px solid #ccc",
                            padding: "8px",
                          }}
                        >
                          ☰
                        </td>
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id}>
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </td>
                        ))}
                      </tr>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </tbody>
            )}
          </Droppable>
        </table>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 8,
          margin: "16px 0",
        }}
      >
        <button
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          &laquo; First
        </button>
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          &lsaquo; Prev
        </button>
        <span style={{ minWidth: 80, textAlign: "center" }}>
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </span>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next &rsaquo;
        </button>
        <button
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          Last &raquo;
        </button>
      </div>
    </DragDropContext>
  );
}
