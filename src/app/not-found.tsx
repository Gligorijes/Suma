import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Head back to the Suma course map and keep practising.",
};

export default function NotFound() {
  return <NotFoundView />;
}
