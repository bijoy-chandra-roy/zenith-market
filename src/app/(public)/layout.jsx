import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";

export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-base-200 text-base-content">
        {children}
      </main>
      <Footer />
    </>
  );
}