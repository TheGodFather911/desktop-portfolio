import type { Metadata } from "next";
export const metadata: Metadata = { title: "Campus juridique", description: "Academic portfolio and resource library." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
