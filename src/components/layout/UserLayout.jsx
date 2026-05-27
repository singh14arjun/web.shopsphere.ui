import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MainLayout from "./MainLayout";

const UserLayout = () => {
  return (
    <MainLayout className="bg-gray-50">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-4">
        <Outlet />
      </main>

      <Footer />
    </MainLayout>
  );
};

export default UserLayout;
