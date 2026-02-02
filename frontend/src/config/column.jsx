"use client";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/date";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical,Pencil,Trash } from "lucide-react";
export const columns =({onDelete})=> [
  { accessorKey: "title", header: "Title" },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <span className="line-clamp-2 text-sm text-muted-foreground">
        {row.original?.description || "-"}
      </span>
    ),
  },
  { accessorKey: "priority", header: "Priority" },
  { accessorKey: "status", header: "Status" },
  {
    accessorKey: "tags",
    header: "Tags",
    cell: ({ row }) => {
      const tags = row.original?.tags;
      if (!tags) return "-";
      return Array.isArray(tags) ? tags.join(", ") : tags;
    },
  },
  {
    accessorKey: "assignee",
    header: "Assignee",
    cell: ({ row }) => row.original?.assignee || "-",
  },

  {
    accessorKey: "due_date",
    header: "Due Date",
    cell: ({ row }) => formatDate(row.original?.due_date),
  },

  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => formatDate(row.original?.createdAt),
  },

  {
    accessorKey: "updatedAt",
    header: "Updated",
    cell: ({ row }) => formatDate(row.original?.updatedAt),
  },

   {
    id: "actions",
    header: "Actions",
    cell: ({row}) => {
      const job=row.original;
      return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="p-1 hover:bg-muted rounded">
            <EllipsisVertical className="h-4 w-4" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-32">
          <DropdownMenuItem >
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-red-600 focus:text-red-600"
            onClick={()=>onDelete(job.id)}
          >
          <Trash className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      )
    },
  },
];
