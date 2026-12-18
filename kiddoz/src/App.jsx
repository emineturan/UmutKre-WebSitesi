import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PageHero from "./components/PageHero.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Etkinlikler from "./pages/Etkinlikler.jsx";
import Classes from "./pages/Classes.jsx";
import Teachers from "./pages/Teachers.jsx";
import Gallery from "./pages/Gallery.jsx";
import Contact from "./pages/Contact.jsx";

function TestimonialsPage() {
  return (
    <>
      <PageHero crumb="Veli Yorumları" title="Veliler Umut Kreş'i Seviyor" />
      <Testimonials />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimizda" element={<About />} />
          <Route path="/etkinlikler" element={<Etkinlikler />} />
          <Route path="/programlar" element={<Navigate to="/etkinlikler" replace />} />
          <Route path="/siniflar" element={<Classes />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}