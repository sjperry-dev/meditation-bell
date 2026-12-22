import type { Metadata } from "next";
import "./globals.css";



export const metadata: Metadata = {
  title: "Meditation Bell",
  description: "A repeating meditation timer with a bell every 5 to 30 minutes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
