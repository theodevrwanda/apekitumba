import React from "react";
import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import {
  HomePage,
  AboutPage,
  AdmissionsPage,
  AcademicsPage,
  StaffPage,
  StudentsPage,
  NewsPage,
  ContactPage,
  GalleryPage,
} from "./pages";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/staff" element={<StaffPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
