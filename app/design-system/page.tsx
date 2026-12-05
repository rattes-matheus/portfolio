import type { Metadata } from "next";
import DesignSystem from "./design-system";

export const metadata: Metadata = {
  title: "Design system | Matheus Rattes",
  robots: { index: false },
};

export default function DesignSystemPage() {
  return <DesignSystem />;
}
