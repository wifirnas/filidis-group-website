import "./globals.css";

/** Root layout — html/body live in `[locale]/layout.tsx`. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
