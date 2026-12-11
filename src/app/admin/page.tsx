import type { Metadata } from "next";
import { AdminPortal } from "@/components/admin-portal";

export const metadata: Metadata = {
  title: "Admin Portal — Slot Availability & Bookings DB",
  description:
    "Mandapam Admin Portal for managing manual slot availability, confirmed bookings, pending leads, and contact inquiries.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPortal />;
}
