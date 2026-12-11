import type { Metadata } from "next";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-600.css";
import "../styles/lab.css";

export const metadata: Metadata = { title: "DataLink · Design Lab", robots: { index: false, follow: false } };
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
