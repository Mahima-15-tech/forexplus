// src/App.jsx
import React from "react";
import { Routes, Route, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CounterSection from "./pages/Home";
import AboutSection from "./pages/About";
import BlogSection from "./pages/Blogs";
import BlogPost from "./pages/BlogPost";
import ServicesAccordion from "./pages/ServicesAccordion"; // make sure path is correct
import ContactSection from "./pages/ContactSection";
import AlgoPage from "./pages/Algo";
import ServicePagesMap from "./pages/ServicePage"; // adjust to where ServicePages.jsx actually lives

function NotFound() {
  return (
    <main className="p-8">
      <h2>Page not found</h2>
      <p>Sorry, the page you are looking for does not exist.</p>
    </main>
  );
}

function ServiceRouteRenderer() {
  const { id } = useParams();
  const PageComp = ServicePagesMap[id];

  if (!id) return null;
  if (!PageComp) return <NotFound />;

  return <PageComp />;
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<CounterSection />} />
        <Route path="/About" element={<AboutSection />} />
        <Route path="/Blogs" element={<BlogSection />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/services" element={<ServicesAccordion />} />
        <Route path="/contact" element={<ContactSection />} />
        <Route path="/Algo" element={<AlgoPage />} />

        <Route path="/services/:id" element={<ServiceRouteRenderer />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}
