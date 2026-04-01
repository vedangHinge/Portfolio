import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen bg-bg text-slate-100">
      <Navbar />
      <main className="py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
