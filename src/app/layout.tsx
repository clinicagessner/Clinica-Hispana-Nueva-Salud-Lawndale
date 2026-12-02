import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  other: {
    "facebook-domain-verification": "szssnn6pnh4t40hq44x1z3nz1p7yga",
    // Reclamo del sitio en Pinterest (no quitar).
    "p:domain_verify": "508d361cc22b4cc09f8594603749ee21",
  },
};

type Props = {
  children: ReactNode;
};

export default function RootLayout({ children }: Props) {
  return children;
}
