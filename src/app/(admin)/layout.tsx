import type { Metadata } from "next";

// Separate root layout for the Keystatic admin: no site header, footer or styles.
export const metadata: Metadata = {
  title: "Content editor",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
