export interface BookingListItem {
  id: string;
  status: string;
  startAt: string;
  endAt: string;
  assignedSpotCode?: string | null;
  vehicleType: string;
  projectRef: string;
  department: string;
}

export interface BookingCharge {
  amountCents: number;
  currency: string;
  breakdownJson: string;
}

export interface BookingResponse {
  id: string;
  status: string;
  startAt: string;
  endAt: string;
  assignedSpotCode?: string | null;
  notes?: string | null;
  companyId: string;
  vehicleId: string;
  plateNumber: string;
  vehicleType: string;
  projectRef: string;
  department: string;
  charge?: BookingCharge | null;
}