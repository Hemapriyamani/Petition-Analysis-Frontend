import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, FileText, LogOut } from "lucide-react";

const OfficerSidebar = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = (path: string) =>
    `text-sm font-medium px-3 py-1.5 rounded-md transition-colors
    ${
      pathname === path
        ? "text-primary bg-accent"
        : "text-foreground hover:text-primary"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* BRAND LEFT */}
          <Link to="/officer/dashboard" className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">PetitionX</span>
          </Link>

          {/* NAV LINKS RIGHT (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">

            <Link
              to="/officer/dashboard"
              className={linkClass("/officer/dashboard")}
            >
              Dashboard
            </Link>

            <Link
              to="/officer/petitions"
              className={linkClass("/officer/petitions")}
            >
              Petitions
            </Link>

            <Link to="/auth">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">

            <Link
              to="/officer/dashboard"
              className="block py-2 text-sm text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>

            <Link
              to="/officer/petitions"
              className="block py-2 text-sm text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Petitions
            </Link>

            <Link
              to="/auth"
              onClick={() => setIsMenuOpen(false)}
              className="block"
            >
              <Button
                variant="outline"
                size="sm"
                className="w-full flex items-center justify-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </Link>

          </div>
        )}
      </div>
    </nav>
  );
};

export default OfficerSidebar;
