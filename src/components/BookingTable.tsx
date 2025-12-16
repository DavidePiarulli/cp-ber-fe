import Link from "next/link";
import { Table } from "@/components/ui/table";
import { StatusBadge } from "@/components/StatusBadge";
import { BookingListItem } from "@/lib/apiTypes";

export function BookingTable({ items }: { items: BookingListItem[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <Table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-2 text-left">Status</th>
            <th className="px-3 py-2 text-left">Period</th>
            <th className="px-3 py-2 text-left">Spot</th>
            <th className="px-3 py-2 text-left">Vehicle</th>
            <th className="px-3 py-2 text-left">Project</th>
            <th className="px-3 py-2 text-left">Department</th>
          </tr>
        </thead>
        <tbody>
          {items.map((b) => (
            <tr key={b.id} className="border-t">
              <td className="px-3 py-2">
                <StatusBadge status={b.status} />
              </td>

              <td className="px-3 py-2">
                <Link className="underline" href={`/bookings/${b.id}`}>
                  {new Date(b.startAt).toLocaleString()} →{" "}
                  {new Date(b.endAt).toLocaleString()}
                </Link>
              </td>

              <td className="px-3 py-2">
                {b.assignedSpotCode ?? "—"}
              </td>

              <td className="px-3 py-2">
                {b.vehicleType}
              </td>

              <td className="px-3 py-2">
                {b.projectRef}
              </td>

              <td className="px-3 py-2">
                {b.department}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}