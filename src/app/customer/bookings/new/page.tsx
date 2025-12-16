"use client";

import { useState } from "react";
import { Protected } from "@/components/Protected";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { bookingCreateSchema } from "@/lib/zodSchemas";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function NewBookingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    companyId: "22222222-2222-2222-2222-222222222222",
    vehicleId: "33333333-3333-3333-3333-333333333331",
    projectRef: "Project X",
    department: "camera",
    startAt: new Date().toISOString(),
    endAt: new Date(Date.now() + 2 * 24 * 3600 * 1000).toISOString(),
    notes: "Please reserve near the gate",
    requestedSpotCode: ""
  });
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    const parsed = bookingCreateSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    try {
      const res = await api<{ id: string }>("/bookings", {
        method: "POST",
        body: JSON.stringify(parsed.data)
      });
      router.push(`/bookings/${res.id}`);
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <Protected>
      <Card className="max-w-2xl">
        <div className="text-xl font-semibold">New booking request</div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {Object.entries(form).map(([k, v]) => (
            <div key={k} className={k === "notes" ? "col-span-2" : ""}>
              <div className="mb-1 text-xs text-gray-600">{k}</div>
              <Input
                value={String(v)}
                onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))}
              />
            </div>
          ))}
        </div>
        {error && <div className="mt-3 text-sm text-red-600">{error}</div>}
        <div className="mt-4">
          <Button onClick={submit}>Submit request</Button>
        </div>
      </Card>
    </Protected>
  );
}