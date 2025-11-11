import { useState } from "react";
import { Search, Menu, X, Globe, User, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const categories = [
        "Electronics", "Machinery", "Apparel", "Home & Garden",
        "Construction", "Auto Parts", "Food & Beverage", "Health"
    ];
    return (<header className="bg-background border-b border-border sticky top-0 z-50">
      {/* Top Bar */}
      <div className="border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center space-x-4 text-muted-foreground">
              <span>Sell on B2B Marketplace</span>
              <span>|</span>
              <span>Help & Support</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="h-8">
                <Globe className="w-4 h-4 mr-1"/>
                EN
              </Button>
              <Button variant="ghost" size="sm" className="h-8">
                <User className="w-4 h-4 mr-1"/>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">TradeHub</h1>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <Input type="text" placeholder="Search products, suppliers, or categories..." className="w-full pl-4 pr-12 h-12 bg-secondary/50 border-border"/>
              <Button size="sm" className="absolute right-1 top-1 h-10 px-6 bg-primary hover:bg-primary-hover">
                <Search className="w-4 h-4"/>
              </Button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/products" className="text-foreground hover:text-primary font-medium">
              Products
            </a>
            <a href="/suppliers" className="text-foreground hover:text-primary font-medium">
              Suppliers
            </a>
            <a href="/buying-requests" className="text-foreground hover:text-primary font-medium">
              Buying Requests
            </a>
            <Button variant="outline" size="sm">
              Post Request
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary-hover">
              Join as Supplier
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
            </Button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="hidden lg:flex items-center space-x-8 py-3 border-t border-border/50">
          <span className="text-sm font-medium text-muted-foreground">Categories:</span>
          {categories.slice(0, 6).map((category) => (<a key={category} href={`/products?category=${category.toLowerCase()}`} className="text-sm text-foreground hover:text-primary transition-colors">
              {category}
            </a>))}
          <a href="/categories" className="text-sm text-primary font-medium">
            View All
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (<div className="lg:hidden bg-background border-t border-border">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Input type="text" placeholder="Search products..." className="w-full pl-4 pr-12 h-12"/>
              <Button size="sm" className="absolute right-1 top-1 h-10">
                <Search className="w-4 h-4"/>
              </Button>
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              <a href="/products" className="block py-2 text-foreground font-medium">
                Products
              </a>
              <a href="/suppliers" className="block py-2 text-foreground font-medium">
                Suppliers
              </a>
              <a href="/buying-requests" className="block py-2 text-foreground font-medium">
                Buying Requests
              </a>
            </nav>

            <div className="space-y-2 pt-4 border-t border-border">
              <Button variant="outline" className="w-full">
                Post Buying Request
              </Button>
              <Button className="w-full bg-primary hover:bg-primary-hover">
                Join as Supplier
              </Button>
            </div>
          </div>
        </div>)}

      {/* Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button size="lg" className="w-14 h-14 rounded-full bg-primary hover:bg-primary-hover shadow-lg">
          <MessageCircle className="w-6 h-6"/>
        </Button>
      </div>
    </header>);
};
export default Header;
