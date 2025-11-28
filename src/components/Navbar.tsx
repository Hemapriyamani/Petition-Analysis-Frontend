import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, FileText, LogOut } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("role"); // or remove "loggedIn" if you used that
    navigate("/auth"); // redirect to login page
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4">

        <div className="flex h-16 items-center justify-between">

          {/* Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">
              PetitionX
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/submit" className="text-sm hover:text-primary">
              Submit Grievance
            </Link>

            <Link to="/track" className="text-sm hover:text-primary">
              Track Status
            </Link>

            <Link to="/dashboard" className="text-sm hover:text-primary">
              My Petitions
            </Link>

            {/* ALWAYS logout button */}
            <Button size="sm" variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link
              to="/submit"
              className="block py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Submit Grievance
            </Link>

            <Link
              to="/track"
              className="block py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Track Status
            </Link>

            <Link
              to="/dashboard"
              className="block py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              My Petitions
            </Link>

            {/* Logout mobile */}
            <Button
              className="w-full"
              size="sm"
              variant="outline"
              onClick={() => {
                handleLogout();
                setIsMenuOpen(false);
              }}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};
