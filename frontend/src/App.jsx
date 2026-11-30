import { Routes, Route } from "react-router-dom";
import CinematicIntro from "./components/CinematicIntro.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import OurStory from "./pages/OurStory.jsx";
import Collections from "./pages/Collections.jsx";
import CollectionDetail from "./pages/CollectionDetail.jsx";
import Gallery from "./pages/Gallery.jsx";
import ProductCatalogue from "./pages/ProductCatalogue.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import CustomEnquiry from "./pages/CustomEnquiry.jsx";
import Contact from "./pages/Contact.jsx";
import Policies from "./pages/Policies.jsx";

export default function App() {
  return (
    <>
      <CinematicIntro />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:slug" element={<CollectionDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/catalogue" element={<ProductCatalogue />} />
          <Route path="/catalogue/:slug" element={<ProductDetail />} />
          <Route path="/enquire" element={<CustomEnquiry />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/policies" element={<Policies />} />
        </Routes>
      </Layout>
    </>
  );
}
