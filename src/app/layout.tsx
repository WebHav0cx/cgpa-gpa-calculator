import type { Metadata } from "next";
import "../styles/theme.css";

export const metadata: Metadata = {
  title: " GPA & CGPA Calculator",
  description: "A modern GPA and CGPA calculator built for students.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
