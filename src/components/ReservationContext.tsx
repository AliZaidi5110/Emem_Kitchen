"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ReservationContextValue = {
  open: boolean;
  openReservation: () => void;
  closeReservation: () => void;
};

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openReservation = useCallback(() => setOpen(true), []);
  const closeReservation = useCallback(() => setOpen(false), []);
  const value = useMemo(
    () => ({ open, openReservation, closeReservation }),
    [open, openReservation, closeReservation],
  );

  return (
    <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error("useReservation must be used within ReservationProvider");
  }
  return ctx;
}
