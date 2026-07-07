/*
 * DESIGN: Industrial Precision
 * Shared page shell: scroll-progress + floating actions, navbar, routed
 * page content, and footer. Resets scroll position on route change.
 */
import { type ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ScrollToTop from "@/components/ScrollToTop";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <ScrollToTop />
      <FloatingActions />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
