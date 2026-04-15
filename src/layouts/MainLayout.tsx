import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f4f7f6] font-bengali text-[#1c1e21]">
      <Header />
      <main className="container mx-auto px-4 pt-[80px] pb-20 md:pb-8 max-w-6xl">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
