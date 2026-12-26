import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import Impact from "./pages/Impact.jsx";
import QuitTobacco from "./pages/QuitTobacco.jsx";
import { Services, ServiceDetails } from "./pages/Services.jsx";
import { News, NewsDetails, MediaContacts, MediaLibrary } from "./pages/News.jsx";
import { About, NotFound } from "./pages/Info.jsx";
import { Careers, Investors, Contact } from "./pages/Forms.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/news" element={<News key="all" />} />
        <Route path="/news/press" element={<News key="press" type="press" />} />
        <Route path="/news/insights" element={<News key="insight" type="insight" />} />
        <Route path="/news/contacts" element={<MediaContacts />} />
        <Route path="/news/media" element={<MediaLibrary />} />
        <Route path="/news/:id" element={<NewsDetails />} />
        <Route path="/impact/:slug?" element={<Impact />} />
        <Route path="/quit-tobacco" element={<QuitTobacco />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
