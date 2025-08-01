import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import moment from "moment";

export type Person = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  registered: Date;
};

const data: Person[] = [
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
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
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
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td
                key={cell.id}
                style={{ border: "1px solid #ccc", padding: "8px" }}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
