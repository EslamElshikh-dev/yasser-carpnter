import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "../globals.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ar-SA" dir="rtl"><body>{children}</body></html>;
}
