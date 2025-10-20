import TableBody from "./TableBody";
import TableHeader from "./TableHeader";

export default function Table({ columns, onSort, sortColumn, data }) {
  return (
    <table id="movieTable" className="table  table-hover">
      <TableHeader columns={columns} onSort={onSort} sortColumn={sortColumn} />
      <TableBody data={data} columns={columns} />
    </table>
  );
}
