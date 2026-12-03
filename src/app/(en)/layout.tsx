import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-arabic";
import "../globals.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en-SA" dir="ltr"><body>{children}</body></html>;
}
