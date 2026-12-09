"use client";

import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { DataTableExample } from "@/components/application/data-table/data-table";
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@/components/base/table/table";
import { DataGridExample } from "@/components/application/docs/examples/data-grid-example";

/**
 * The grid framed like the Data Table preview: on desktop it is painted at its
 * real 960px width and cropped to its top-left corner, so the cells read at
 * their true size; narrower screens keep scaling it to fit.
 */
function DataGridPreview() {
  const localize = useTemplateCopy();
  return localize((
    <div className="absolute top-[15px] end-4 start-4 h-[212px] overflow-hidden rounded-[6px] xl:end-auto xl:start-[15px] xl:h-[179px] xl:w-[275px]">
      <div className="w-[960px] origin-top-left rtl:origin-top-right scale-[calc((100cqw-32px)/960)] xl:scale-100">
        <DataGridExample rowCount={48} showTitle={false} height={264} />
      </div>
    </div>
  ));
}

export function DataTablePreview() {
  const localize = useTemplateCopy();
  return localize((
    <div className="absolute top-[15px] end-4 start-4 h-[212px] overflow-hidden rounded-[6px] xl:end-auto xl:start-[15px] xl:h-[179px] xl:w-[275px]">
      {/* On desktop the table is painted at its real 790px width and cropped
          by the card, the same way the sidebar preview is, so the rows read at
          their true size instead of being shrunk to a third. Narrower screens
          keep scaling to fit, where a crop would leave too little of it. */}
      <div className="w-[790px] origin-top-left rtl:origin-top-right scale-[calc((100cqw-32px)/790)] xl:scale-100">
        <DataTableExample showSizeToggle={false} pageSize={5} />
      </div>
    </div>
  ));
}

export default {
  "/components/data-grid": DataGridPreview,
  "/components/data-table": DataTablePreview,
  "/components/table": () => (
    <div className="absolute inset-0 overflow-hidden">
      {/* Deliberately unscaled: the table reads better at its real size,
          running off the end edge, than shrunk to fit the card. */}
      <div className="w-[520px] origin-top-left rtl:origin-top-right">
        <Table aria-label="Customers">
          <TableHeader>
            <TableColumn id="name" isRowHeader>
              Name
            </TableColumn>
            <TableColumn id="role">Role</TableColumn>
            <TableColumn id="status">Status</TableColumn>
          </TableHeader>
          <TableBody>
            <TableRow id="1">
              <TableCell>Olivia Rhye</TableCell>
              <TableCell>Product Designer</TableCell>
              <TableCell>Active</TableCell>
            </TableRow>
            <TableRow id="2">
              <TableCell>Phoenix Baker</TableCell>
              <TableCell>Engineer</TableCell>
              <TableCell>Active</TableCell>
            </TableRow>
            <TableRow id="3">
              <TableCell>Lana Steiner</TableCell>
              <TableCell>Design Lead</TableCell>
              <TableCell>Invited</TableCell>
            </TableRow>
            <TableRow id="4">
              <TableCell>Demi Wilkinson</TableCell>
              <TableCell>Frontend Engineer</TableCell>
              <TableCell>Active</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  ),
};
