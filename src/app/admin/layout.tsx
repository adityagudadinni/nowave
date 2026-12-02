import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NoWave Admin Portal",
  description: "Protected NoWave hospitality operations dashboard.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
