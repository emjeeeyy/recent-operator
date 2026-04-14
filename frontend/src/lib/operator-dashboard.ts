import { apiFetch } from "@/lib/api-client";

export type OperatorDashboardResponse = {
  kpis: {
    incomingToday: number;
    currentlyStored: number;
    pickedUpToday: number;
    customersServed: number;
  };
  earnings: {
    totalEarned: number;
    weeklyIncrease: number;
    incentives: number;
    bonusesEarned: number;
  };
  meta: {
    currency: string;
    timeframe: string;
    derivedFrom: string;
  };
};

export type OperatorManualEntryResponse = {
  parcel: {
    id: string;
    trackingNumber: string;
    sender: string;
    recipient: string;
    status: "incoming" | "stored" | "picked-up" | "dispatched";
    arrivalTime?: string;
    storageLocation?: string | null;
  };
};

export async function fetchOperatorDashboard() {
  const response = await apiFetch("/api/operator/dashboard");
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to load operator dashboard.");
  }

  return result as OperatorDashboardResponse;
}

export async function submitOperatorManualEntry(trackingNumber: string) {
  const response = await apiFetch("/api/operator/dashboard/manual-entry", {
    method: "POST",
    body: JSON.stringify({ trackingNumber }),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unable to register this parcel right now.");
  }

  return result as OperatorManualEntryResponse;
}
