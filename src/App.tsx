import { Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Quality from './pages/Quality';
import Gallery from './pages/Gallery';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tentang-kami" element={<About />} />
        <Route path="produk" element={<Products />} />
        <Route path="produk/:slug" element={<ProductDetail />} />
        <Route path="kualitas" element={<Quality />} />
        <Route path="galeri" element={<Gallery />} />
        <Route path="artikel" element={<Articles />} />
        <Route path="artikel/:slug" element={<ArticleDetail />} />
        <Route path="kontak" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
