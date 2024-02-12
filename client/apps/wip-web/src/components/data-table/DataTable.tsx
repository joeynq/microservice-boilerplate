import { Box, Button, Menu, Stack, Table, TableProps } from "@mantine/core";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
  ColumnOrderState,
  TableOptions,
} from "@tanstack/react-table";
import { useState } from "react";
import {} from "@mantine/hooks";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

export interface DataTableProps<T> extends Omit<TableProps, "data"> {
  data?: T[];
  tableData?: TableProps["data"];
  columns: ColumnDef<T>[];
  enableColumnVisibility?: boolean;
  enableColumnOrder?: boolean;
}

export function DataTable<T>({
  data = [],
  columns: defaultColumns,
  enableColumnVisibility,
  enableColumnOrder,
  ...props
}: DataTableProps<T>) {
  const [columns] = useState(() => [...defaultColumns]);

  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([]);

  const options: TableOptions<T> = {
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  };

  if (enableColumnVisibility) {
    options.state = {
      ...options.state,
      columnVisibility,
    };
    options.onColumnVisibilityChange = setColumnVisibility;
  }

  if (enableColumnOrder) {
    options.state = {
      ...options.state,
      columnOrder,
    };
    options.onColumnOrderChange = setColumnOrder;
  }

  const { getHeaderGroups, getRowModel, getFooterGroups, getAllLeafColumns } =
    useReactTable(options);

  return (
    <Stack>
      <Box>
        {enableColumnVisibility && (
          <Menu>
            <Menu.Target>
              <Button variant="light">Show/hide columns</Button>
            </Menu.Target>
            <Menu.Dropdown>
              {getAllLeafColumns().map((column) => (
                <Menu.Item
                  key={column.id}
                  leftSection={
                    column.getIsVisible() ? <IconEye /> : <IconEyeOff />
                  }
                  onClick={() => column.toggleVisibility()}
                >
                  {column.id}
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>
        )}
      </Box>
      <Table {...props}>
        <Table.Thead>
          {getHeaderGroups().map((headerGroup) => (
            <Table.Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <Table.Th
                  key={header.id}
                  colSpan={header.colSpan}
                  rowSpan={header.rowSpan}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </Table.Th>
              ))}
            </Table.Tr>
          ))}
        </Table.Thead>
        <Table.Tbody>
          {getRowModel().rows.map((row) => (
            <Table.Tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <Table.Td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Table.Td>
              ))}
            </Table.Tr>
          ))}
        </Table.Tbody>
        <Table.Tfoot>
          {getFooterGroups().map((footerGroup) => (
            <Table.Tr key={footerGroup.id}>
              {footerGroup.headers.map((header) => (
                <Table.Td key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.footer,
                        header.getContext(),
                      )}
                </Table.Td>
              ))}
            </Table.Tr>
          ))}
        </Table.Tfoot>
      </Table>
    </Stack>
  );
}
