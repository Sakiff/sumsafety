// App.jsx
import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import ScrollToTop from "./utils/ScrollToTop";

const Root = lazy(() => import("./pages/Root"));
const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Contact = lazy(() => import("./pages/Contact"));

// Admin Pages
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminLayout = lazy(() => import("./admin/AdminRoot"));
const AdminProducts = lazy(() => import("./admin/AdminProducts"));
const AdminSettings = lazy(() => import("./admin/Settings"));
const AdminPage = lazy(() => import("./admin/AdminPage"));
const ProtectedRoute = lazy(() => import("./admin/ProtectedRoute"));

const App = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Root />}>
          <Route index element={<Home />} />
          <Route path="mehsullar" element={<Products />} />
          <Route path="mehsullar/:id" element={<ProductDetail />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<BlogPost />} />
          <Route path="haqqimizda" element={<About />} />
          <Route path="elaqe" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminPage />} />
          <Route path="mehsullar" element={<AdminProducts />} />
          <Route path="sifreni-deyismek" element={<AdminSettings />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
