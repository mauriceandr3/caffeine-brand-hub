import { cn } from "@/lib/utils";
import {
  Coffee,
  FolderOpen,
  Home,
  Image,
  Layout,
  Lightbulb,
  Lock,
  LogIn,
  LogOut,
  MessageSquare,
  Palette,
  Type,
  Upload,
} from "lucide-react";
import type { Page } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface NavItem {
  id: Page;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  gated?: boolean;
}

const BRAND_NAV: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "logo", label: "Logo", icon: Image },
  { id: "colors", label: "Colors", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
];

const CONTENT_NAV: NavItem[] = [
  { id: "voice-tone", label: "Voice & Tone", icon: MessageSquare, gated: true },
  { id: "templates", label: "Templates", icon: Layout, gated: true },
  { id: "inspiration", label: "Inspiration", icon: Lightbulb, gated: true },
];

const ASSETS_NAV: NavItem[] = [
  { id: "assets", label: "Assets", icon: FolderOpen },
  { id: "upload", label: "Upload", icon: Upload, gated: true },
];

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal
    ? `${principal.slice(0, 5)}...${principal.slice(-3)}`
    : "";

  const renderNavGroup = (label: string, items: NavItem[]) => (
    <div className="mb-5">
      <p className="text-[10px] font-semibold text-muted-foreground tracking-widest uppercase px-3 mb-1.5">
        {label}
      </p>
      {items.map((item) => {
        const isActive = currentPage === item.id;
        const isLocked = item.gated && !isAuthenticated;
        const Icon = item.icon;
        return (
          <button
            type="button"
            key={item.id}
            data-ocid={`sidebar.${item.id}.link`}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[14px] transition-colors mb-0.5",
              isActive
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:text-foreground hover:bg-surface-hover",
            )}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="flex-1 text-left">{item.label}</span>
            {isLocked && <Lock className="w-3 h-3 opacity-50" />}
          </button>
        );
      })}
    </div>
  );

  return (
    <aside className="w-[220px] min-w-[220px] h-screen bg-sidebar border-r border-border flex flex-col">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Coffee className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-[15px] tracking-tight text-foreground">
            Caffeine
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-2 py-4">
        {renderNavGroup("Brand", BRAND_NAV)}
        {renderNavGroup("Content", CONTENT_NAV)}
        {renderNavGroup("Assets", ASSETS_NAV)}
      </nav>

      {/* Auth */}
      <div className="px-2 pb-4 border-t border-border pt-3">
        {isAuthenticated ? (
          <div className="space-y-1">
            <p className="text-[11px] text-muted-foreground px-3 truncate">
              {shortPrincipal}
            </p>
            <button
              type="button"
              data-ocid="auth.logout.button"
              onClick={clear}
              className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[13px] text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <button
            type="button"
            data-ocid="auth.login.button"
            onClick={login}
            disabled={isLoggingIn}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium"
          >
            <LogIn className="w-3.5 h-3.5" />
            {isLoggingIn ? "Signing in..." : "Sign In"}
          </button>
        )}
      </div>
    </aside>
  );
}
