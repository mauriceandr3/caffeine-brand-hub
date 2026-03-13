import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import ChatPanel from "./components/ChatPanel";
import Sidebar from "./components/Sidebar";
import AssetsPage from "./pages/AssetsPage";
import ColorsPage from "./pages/ColorsPage";
import HomePage from "./pages/HomePage";
import InspirationPage from "./pages/InspirationPage";
import LogoPage from "./pages/LogoPage";
import TemplatesPage from "./pages/TemplatesPage";
import TypographyPage from "./pages/TypographyPage";
import UploadPage from "./pages/UploadPage";
import VoiceTonePage from "./pages/VoiceTonePage";

export type Page =
  | "home"
  | "logo"
  | "colors"
  | "typography"
  | "voice-tone"
  | "templates"
  | "inspiration"
  | "assets"
  | "upload";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "logo":
        return <LogoPage />;
      case "colors":
        return <ColorsPage />;
      case "typography":
        return <TypographyPage />;
      case "voice-tone":
        return <VoiceTonePage />;
      case "templates":
        return <TemplatesPage />;
      case "inspiration":
        return <InspirationPage />;
      case "assets":
        return <AssetsPage onNavigate={setCurrentPage} />;
      case "upload":
        return <UploadPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 overflow-y-auto scrollbar-thin">
        {renderPage()}
      </main>
      <ChatPanel />
      <Toaster />
    </div>
  );
}
