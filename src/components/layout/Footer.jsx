import { Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
const Footer = () => {
    const [showScrollTop, setShowScrollTop] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const companyLinks = [
        "About Us", "Careers", "Press Center", "Investor Relations",
        "Corporate Responsibility", "Intellectual Property"
    ];
    const tradeServices = [
        "Trade Assurance", "Business Identity", "Logistics Service",
        "Letter of Credit", "Inspection Service", "Secure Payment"
    ];
    const buyerServices = [
        "Post Buying Request", "Search Products", "Membership Benefits",
        "Buyer Protection", "Download App", "Global Supplier"
    ];
    const supplierServices = [
        "Sell on TradeHub", "Supplier Membership", "Learning Center",
        "Partner Program", "Success Stories", "Seller Protection"
    ];
    return (<>
      <footer className="bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-bold text-primary mb-4">TradeHub</h3>
              <p className="text-background/80 text-sm mb-4">
                The world's leading B2B marketplace connecting millions of buyers and suppliers globally.
              </p>
              <div className="flex space-x-3">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-background/10">
                  <Facebook className="w-4 h-4"/>
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-background/10">
                  <Twitter className="w-4 h-4"/>
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-background/10">
                  <Linkedin className="w-4 h-4"/>
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-background/10">
                  <Instagram className="w-4 h-4"/>
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-background/10">
                  <Youtube className="w-4 h-4"/>
                </Button>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {companyLinks.map((link) => (<li key={link}>
                    <a href="#" className="text-background/80 hover:text-background text-sm transition-colors">
                      {link}
                    </a>
                  </li>))}
              </ul>
            </div>

            {/* Trade Services */}
            <div>
              <h4 className="font-semibold mb-4">Trade Services</h4>
              <ul className="space-y-2">
                {tradeServices.map((service) => (<li key={service}>
                    <a href="#" className="text-background/80 hover:text-background text-sm transition-colors">
                      {service}
                    </a>
                  </li>))}
              </ul>
            </div>

            {/* Buyer Services */}
            <div>
              <h4 className="font-semibold mb-4">For Buyers</h4>
              <ul className="space-y-2">
                {buyerServices.map((service) => (<li key={service}>
                    <a href="#" className="text-background/80 hover:text-background text-sm transition-colors">
                      {service}
                    </a>
                  </li>))}
              </ul>
            </div>

            {/* Supplier Services */}
            <div>
              <h4 className="font-semibold mb-4">For Suppliers</h4>
              <ul className="space-y-2">
                {supplierServices.map((service) => (<li key={service}>
                    <a href="#" className="text-background/80 hover:text-background text-sm transition-colors">
                      {service}
                    </a>
                  </li>))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="border-t border-background/20 py-8">
            <div className="text-center">
              <h4 className="font-semibold mb-2">Stay Updated</h4>
              <p className="text-background/80 text-sm mb-4">
                Get the latest trade news and market insights delivered to your inbox
              </p>
              <div className="flex max-w-md mx-auto">
                <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 rounded-l-md text-foreground border-0 focus:outline-none"/>
                <Button className="rounded-l-none bg-primary hover:bg-primary-hover">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-background/20 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-background/80 text-sm mb-4 md:mb-0">
                © 2024 TradeHub. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-background/80 hover:text-background">Privacy Policy</a>
                <a href="#" className="text-background/80 hover:text-background">Terms of Service</a>
                <a href="#" className="text-background/80 hover:text-background">Cookie Policy</a>
                <a href="#" className="text-background/80 hover:text-background">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (<Button onClick={scrollToTop} className="fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full bg-primary hover:bg-primary-hover shadow-lg" size="sm">
          <ArrowUp className="w-5 h-5"/>
        </Button>)}
    </>);
};
export default Footer;
