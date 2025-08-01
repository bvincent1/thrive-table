import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import moment from "moment";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import type { DropResult } from "@hello-pangea/dnd";

export type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  registered: Date;
};

const initialData: Person[] = [
  {
    id: "123",
    firstName: "Alice",
    lastName: "Smith",
    email: "as@test.ca",
    city: "calgary",
    registered: moment().subtract(5, "days").toDate(),
  },
  {
    id: "1234",
    firstName: "Bob",
    lastName: "Smith",
    email: "bs@test.ca",
    city: "calgary",
    registered: moment().subtract(12, "days").toDate(),
  },
  {
    id: "1235",
    firstName: "Eve",
    lastName: "Alice",
    email: "ea@test.ca",
    city: "lethbridge",
    registered: moment().subtract(30, "days").toDate(),
  },
];

const columns: ColumnDef<Person>[] = [
  {
    header: "Full Name",
    cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
  },
  {
    header: "Email",
    accessorKey: "email",
  },
  {
    header: "City",
    accessorKey: "city",
  },
  {
    header: "Days Registered",
    cell: ({ row }) => moment().diff(moment(row.original.registered), "days"),
  },
];

export function BasicTable() {
  const [data, setData] = useState<Person[]>(initialData);
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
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
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}></th>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{ border: "1px solid #ccc", padding: "8px" }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <Droppable droppableId="table-body" direction="vertical">
          {(provided) => (
            <tbody ref={provided.innerRef} {...provided.droppableProps}>
              {table.getRowModel().rows.map((row, idx) => (
                <Draggable key={row.id} draggableId={row.id} index={idx}>
                  {(provided, snapshot) => (
                    <tr
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      style={{
                        ...provided.draggableProps.style,
                        background: snapshot.isDragging ? '#e0f7fa' : undefined,
                      }}
                    >
                      <td {...provided.dragHandleProps} style={{ cursor: 'grab', border: "1px solid #ccc", padding: "8px" }}>☰</td>
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          style={{ border: "1px solid #ccc", padding: "8px" }}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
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
    </DragDropContext>
  );
}
