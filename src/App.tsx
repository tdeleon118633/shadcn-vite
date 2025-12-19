import { useState, useEffect } from "react";
import DashboardLayout from "./lib/dashboard/layout";
import HomePage from "./lib/dashboard/home/page";
import AccordionPage from "./lib/dashboard/accordion/page";
import AlertPage from "./lib/dashboard/alert/page";
import ButtonPage from "./lib/dashboard/button/page";
import SheetPage from "./lib/dashboard/sheet/page";
import SkeletonPage from "./lib/dashboard/skeleton/page";
import DataTablePage from "./lib/dashboard/data-table/page";

export default function App() {
  const getInitialPage = () => window.location.hash.slice(1) || "home";
  const [currentPage, setCurrentPage] = useState<string>(getInitialPage);

  useEffect(() => {
    // Escuchar cambios en el hash
    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1) || "home";
      setCurrentPage(newHash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "accordion":
        return <AccordionPage />;
      case "alert":
        return <AlertPage />;
      case "button":
        return <ButtonPage />;
      case "sheet":
          return <SheetPage />;
      case "skeleton":
          return <SkeletonPage />;
      case "data-table":
          return <DataTablePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <DashboardLayout>
      {renderPage()}
    </DashboardLayout>
  );
}