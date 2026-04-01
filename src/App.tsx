import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import Services from './pages/Services';
import Documents from './pages/Documents';
import Dealers from './pages/Dealers';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Contacts from './pages/Contacts';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="product/:id" element={<Product />} />
          <Route path="services" element={<Services />} />
          <Route path="documents" element={<Documents />} />
          <Route path="dealers" element={<Dealers />} />
          <Route path="about" element={<About />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
      </Routes>
    </Router>
  );
}
