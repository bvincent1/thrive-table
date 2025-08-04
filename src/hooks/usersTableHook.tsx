import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";
import type { SortingState, ColumnDef } from "@tanstack/react-table";
import moment from "moment";

import type { User } from "../libs/types";

const columns: ColumnDef<User>[] = [
  {
    header: "Id",
    accessorKey: "id",
    enableSorting: true,
  },
  {
    header: "First name",
    accessorKey: "firstName",
    enableSorting: true,
  },
  {
    header: "Last name",
    accessorKey: "lastName",
    enableSorting: true,
  },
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
    header: "Registration Date",
    accessorKey: "registered",
    accessorFn: (row) => moment(row.registered).format(),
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

function useUsersTable({ initialData }: { initialData: User[] }) {
  const [data, setData] = useState<User[]>(initialData);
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
    enableHiding: true,
  });

  return {
    table,
    setTableData: setData,
    sorting,
  };
}

export default useUsersTable;
