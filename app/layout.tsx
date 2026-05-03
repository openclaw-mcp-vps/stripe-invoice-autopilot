import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Invoice Autopilot – Auto-generate invoices from Stripe payments",
  description: "Automatically creates professional PDF invoices by parsing Stripe payment descriptions, customer data, and metadata. Built for SaaS founders and freelancers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1b634b16-6987-4d47-bd19-001170792a6a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
