import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Pharmacy Management System",
  description: "Next.js + Spring Boot pharmacy management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
