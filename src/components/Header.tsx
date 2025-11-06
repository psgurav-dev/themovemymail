import { Home } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground py-4 px-6">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-white p-2 rounded">
            <Home className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Address Change US</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/faq" className="text-sm hover:underline">
            FAQ
          </Link>
          <Link to="/refund" className="text-sm hover:underline">
            Refund
          </Link>
          <Link to="/contact" className="text-sm hover:underline">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
