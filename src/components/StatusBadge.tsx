import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "APPROVED" ? "bg-green-50" :
    status === "REQUESTED" ? "bg-yellow-50" :
    status === "ACTIVE" ? "bg-blue-50" :
    status === "COMPLETED" ? "bg-gray-100" :
    "bg-red-50";

  return <Badge className={cls}>{status}</Badge>;
}