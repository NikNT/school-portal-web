import "./globals.css";
import type { Metadata } from "next";

import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "School Portal",
  description: "School Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
