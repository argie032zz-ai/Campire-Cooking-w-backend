import { useEffect, useState } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import MenuPage from "./pages/MenuPage";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import { api } from "./lib/api";
import NotFoundPage from "./pages/NotFoundPage";
import BouncingBunny from "./components/BouncingBunny";

// Protect the admin page.

function ProtectedRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    let active = true;

    api
      .getCurrentAdmin()
      .then(() => {
        if (active) {
          setAuthenticated(true);
        }
      })
      .catch(() => {
        if (active) {
          setAuthenticated(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (authenticated === null) {
    return (
      <div
        className="
        min-h-[60vh]
        flex items-center justify-center
      "
      >
        <p>Verifying administrator session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function MainLayout() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <BouncingBunny />
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/AboutPage" element={<AboutPage />} />
            <Route path="/MenuPage" element={<MenuPage />} />
            <Route path="/Contact" element={<Contact />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route path="" element={<Navigate to="/" replace />} />
          </Route>

          {/* 404 — no header */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
