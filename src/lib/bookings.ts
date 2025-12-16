import { api } from "@/lib/api";
import { BookingListItem, BookingResponse } from "@/lib/apiTypes";

export const BookingApi = {
  listAdmin(): Promise<BookingListItem[]> {
    return api<BookingListItem[]>("/admin/bookings");
  },

  approve(id: string, spotCode: string): Promise<BookingResponse> {
    return api<BookingResponse>(`/admin/bookings/${id}/approve`, {
      method: "POST",
      body: JSON.stringify({ spotCode })
    });
  },

  decline(id: string): Promise<BookingResponse> {
    return api<BookingResponse>(`/admin/bookings/${id}/decline`, {
      method: "POST"
    });
  }
};