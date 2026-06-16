import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";

import { Providers } from "@/app/providers";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      lang="es"
      className={cn("dark font-sans", montserrat.variable)}
    >
      <body className={cn(montserrat.className, "font-sans antialiased")}>
        <Providers
          themeProps={{
            attribute: "class",
            defaultTheme: "dark",
            enableSystem: false,
            storageKey: "explantacion-theme",
          }}
        >
          {children}
        </Providers>
      </body>
    </html>
  );
}
