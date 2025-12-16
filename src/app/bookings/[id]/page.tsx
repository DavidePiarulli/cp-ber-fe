"use client";

import { useEffect, useState } from "react";
import { Protected } from "@/components/Protected";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { euros } from "@/lib/fmt";

type Booking = {
  id: string;
  status: string;
  startAt: string;
  endAt: string;
  spotCode: string | null;
  notes: string | null;
  vehiclePlate: string;
  vehicleCommercialType: string;
  projectRef: string;
  department: string;
  charge: null | { amountCents: number; currency: string; breakdownJson: string };
};

export default function BookingDetail({ params }: { params: { id: string } }) {
  const [b, setB] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Booking>(`/bookings/${params.id}`).then(setB).catch((e) => setError(e.message));
  }, [params.id]);

  async function cancel() {
    await api(`/bookings/${params.id}/cancel`, { method: "POST" });
    const refreshed = await api<Booking>(`/bookings/${params.id}`);
    setB(refreshed);
  }

  return (
    <Protected>
      {error && <Card className="border-red-200">{error}</Card>}
      {b && (
        <div className="space-y-4">
          <Card>
            <div className="text-xl font-semibold">Booking {b.id}</div>
            <div className="mt-2 text-sm text-gray-600">{b.status}</div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div>Period</div><div>{new Date(b.startAt).toLocaleString()} → {new Date(b.endAt).toLocaleString()}</div>
              <div>Spot</div><div>{b.spotCode ?? "—"}</div>
              <div>Vehicle</div><div>{b.vehiclePlate} · {b.vehicleCommercialType}</div>
              <div>Project</div><div>{b.projectRef}</div>
              <div>Department</div><div>{b.department}</div>
              <div>Notes</div><div>{b.notes ?? "—"}</div>
            </div>
            <div className="mt-4">
              <Button onClick={cancel} disabled={b.status === "ACTIVE" || b.status === "COMPLETED"}>Cancel</Button>
            </div>
          </Card>

          <Card>
            <div className="text-lg font-semibold">Receipt data</div>
            {b.charge ? (
              <div className="mt-2 text-sm">
                <div>Total: {euros(b.charge.amountCents)} {b.charge.currency}</div>
                <pre className="mt-3 overflow-auto rounded-xl border bg-gray-50 p-3 text-xs">
                  {b.charge.breakdownJson}
                </pre>
              </div>
            ) : (
              <div className="mt-2 text-sm text-gray-600">No charge yet (check-out not completed).</div>
            )}
          </Card>
        </div>
      )}
    </Protected>
  );
}