"use client";

import { useEffect, useState } from "react";
import { Protected } from "@/components/Protected";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookingTable } from "@/components/BookingTable";
import { BookingListItem } from "@/lib/apiTypes";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/ApiError";
import { handleApiError } from "@/lib/handleApiError";

export default function AdminPage() {
  const [items, setItems] = useState<BookingListItem[]>([]);
  const [spotCode, setSpotCode] = useState("S01");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api<BookingListItem[]>("/admin/bookings")
      .then(setItems)
      .catch((e: ApiError) => setError(handleApiError(e)));
  }, []);

  async function approve(id: string) {
    try {
      setLoading(true);
      await api(`/admin/bookings/${id}/approve`, {
        method: "POST",
        body: JSON.stringify({ spotCode })
      });
      setItems(await api<BookingListItem[]>("/admin/bookings"));
      setError(null);
    } catch (e) {
      setError(handleApiError(e as ApiError));
    } finally {
      setLoading(false);
    }
  }

  async function decline(id: string) {
    try {
      setLoading(true);
      await api(`/admin/bookings/${id}/decline`, { method: "POST" });
      setItems(await api<BookingListItem[]>("/admin/bookings"));
      setError(null);
    } catch (e) {
      setError(handleApiError(e as ApiError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Protected>
      <div className="text-xl font-semibold">Admin dashboard</div>

      {error && (
        <Card className="mt-4 border-red-400 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </Card>
      )}

      <Card className="mt-4">
        <div className="text-sm font-semibold">Approve actions</div>
        <div className="mt-2 flex items-center gap-2 text-sm">
          <div>Spot code</div>
          <div className="w-32">
            <Input value={spotCode} onChange={(e) => setSpotCode(e.target.value)} />
          </div>
        </div>
      </Card>

      <div className="mt-4">
        <BookingTable items={items} />
      </div>

      <Card className="mt-4">
        <div className="text-sm font-semibold">Quick actions (first 5 rows)</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {items.slice(0, 5).map((b) => (
            <div key={b.id} className="flex items-center gap-2 rounded-xl border bg-white p-2 text-xs">
              <div className="font-mono">{b.id.slice(0, 8)}</div>
              <Button
                onClick={() => approve(b.id)}
                disabled={loading || b.status !== "REQUESTED"}
              >
                Approve
              </Button>
              <Button
                onClick={() => decline(b.id)}
                disabled={loading || b.status !== "REQUESTED"}
              >
                Decline
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </Protected>
  );
}