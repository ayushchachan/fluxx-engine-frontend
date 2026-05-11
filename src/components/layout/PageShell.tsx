import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/**
 * PageShell — wraps every page route with the shared Navbar and Footer.
 * Pages that need different chrome (e.g. a full-screen landing with transparent nav)
 * can import individual pieces instead.
 */
export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 pt-16 md:pt-18">
        {children}
      </main>
      <Footer />
    </>
  );
}
