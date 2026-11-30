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
import Login from "./pages/studio/Login.jsx";
import StudioLayout from "./pages/studio/StudioLayout.jsx";
import Dashboard from "./pages/studio/Dashboard.jsx";
import Customers from "./pages/studio/Customers.jsx";
import Orders from "./pages/studio/Orders.jsx";
import Products from "./pages/studio/Products.jsx";
import GalleryManager from "./pages/studio/GalleryManager.jsx";
import Calendar from "./pages/studio/Calendar.jsx";

export default function App() {
  return (
    <>
      <CinematicIntro />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/our-story" element={<Layout><OurStory /></Layout>} />
        <Route path="/collections" element={<Layout><Collections /></Layout>} />
        <Route path="/collections/:slug" element={<Layout><CollectionDetail /></Layout>} />
        <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
        <Route path="/catalogue" element={<Layout><ProductCatalogue /></Layout>} />
        <Route path="/catalogue/:slug" element={<Layout><ProductDetail /></Layout>} />
        <Route path="/enquire" element={<Layout><CustomEnquiry /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/policies" element={<Layout><Policies /></Layout>} />
        <Route path="/studio/login" element={<Login />} />
        <Route path="/studio" element={<StudioLayout><Dashboard /></StudioLayout>} />
        <Route path="/studio/customers" element={<StudioLayout><Customers /></StudioLayout>} />
        <Route path="/studio/orders" element={<StudioLayout><Orders /></StudioLayout>} />
        <Route path="/studio/products" element={<StudioLayout><Products /></StudioLayout>} />
        <Route path="/studio/gallery" element={<StudioLayout><GalleryManager /></StudioLayout>} />
        <Route path="/studio/calendar" element={<StudioLayout><Calendar /></StudioLayout>} />
      </Routes>
    </>
  );
}
