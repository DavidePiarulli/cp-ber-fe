"use client";

import { useState } from "react";
import { Protected } from "@/components/Protected";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { euros } from "@/lib/fmt";

export default function OpsPage() {
  const [bookingId, setBookingId] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function checkIn() {
    setMsg(null);
    const res = await api<any>(`/ops/bookings/${bookingId}/check-in`, { method: "POST" });
    setMsg(`Checked-in. Status=${res.status}`);
  }

  async function checkOut() {
    setMsg(null);
    const res = await api<any>(`/ops/bookings/${bookingId}/check-out`, { method: "POST" });
    setMsg(`Checked-out. Total=${euros(res.amountCents)} ${res.currency}`);
  }

  return (
    <Protected>
      <div className="text-xl font-semibold">Check-in / Check-out</div>
      <Card className="mt-4 max-w-xl">
        <div className="text-sm text-gray-600">Paste booking ID</div>
        <div className="mt-2">
          <Input value={bookingId} onChange={(e) => setBookingId(e.target.value)} placeholder="UUID" />
        </div>
        <div className="mt-3 flex gap-2">
          <Button onClick={checkIn}>Check-in</Button>
          <Button onClick={checkOut}>Check-out</Button>
        </div>
        {msg && <div className="mt-3 text-sm">{msg}</div>}
      </Card>
    </Protected>
  );
}