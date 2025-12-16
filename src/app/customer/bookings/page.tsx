"use client";

import { useEffect, useState } from "react";
import { Protected } from "@/components/Protected";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { api } from "@/lib/api";
import { BookingTable, BookingListItem } from "@/components/BookingTable";

export default function CustomerBookingsPage() {
  const [items, setItems] = useState<BookingListItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<BookingListItem[]>("/bookings").then(setItems).catch((e) => setError(e.message));
  }, []);

  return (
    <Protected>
      <div className="flex items-center justify-between">
        <div className="text-xl font-semibold">My bookings</div>
        <Link href="/customer/bookings/new"><Button>New booking</Button></Link>
      </div>
      {error && <Card className="mt-4 border-red-200">{error}</Card>}
      <div className="mt-4">
        <BookingTable items={items} />
      </div>
    </Protected>
  );
}