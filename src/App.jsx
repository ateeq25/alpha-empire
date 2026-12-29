import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/layout/Header/Header";
import Home from "./pages/Home/Home";
import Service from "./pages/Service/Service";
import Portfolio from "./pages/Portfolio/Portfolio";
import Contact from "./pages/Contact/Contact";
import NotFound from "./pages/NotFound/NotFound";
import Footer from "./components/layout/Footer/Footer";

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  const isNotFoundPage =
    location.pathname !== "/" &&
    !location.pathname.startsWith("/services/") &&
    location.pathname !== "/portfolio" &&
    location.pathname !== "/contact";

  return (
    <>
      {!isNotFoundPage && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:serviceName" element={<Service />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isNotFoundPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
