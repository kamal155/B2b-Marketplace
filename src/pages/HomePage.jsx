import { useState } from "react";
import { Search, ShoppingCart, Shield, Globe, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CategoryCardSkeleton } from "@/components/ui/loading-skeleton";
const HomePage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const featuredCategories = [
        { name: "Electronics & Electrical", icon: "💻", products: "2.5M" },
        { name: "Machinery & Equipment", icon: "⚙️", products: "1.8M" },
        { name: "Apparel & Fashion", icon: "👕", products: "3.2M" },
        { name: "Home & Garden", icon: "🏠", products: "1.5M" },
        { name: "Construction & Building", icon: "🏗️", products: "900K" },
        { name: "Auto & Transportation", icon: "🚗", products: "1.2M" },
        { name: "Food & Agriculture", icon: "🌾", products: "800K" },
        { name: "Health & Medical", icon: "🏥", products: "600K" },
    ];
    const platformFeatures = [
        {
            icon: Shield,
            title: "Trade Assurance",
            description: "Secure payment and order protection for every transaction"
        },
        {
            icon: Globe,
            title: "Global Reach",
            description: "Connect with suppliers and buyers from 190+ countries"
        },
        {
            icon: Users,
            title: "Verified Suppliers",
            description: "Pre-screened suppliers with proven business credentials"
        },
        {
            icon: Zap,
            title: "Fast Matching",
            description: "AI-powered supplier matching for your specific needs"
        }
    ];
    const handleSearch = () => {
        setIsLoading(true);
        // Simulate search
        setTimeout(() => {
            setIsLoading(false);
            window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
        }, 1000);
    };
    return (<div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-light via-background to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            The World's Leading
            <span className="text-primary"> B2B Marketplace</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Connect with millions of suppliers and buyers worldwide. Source products, 
            find suppliers, and grow your business with confidence.
          </p>

          {/* Hero Search Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex flex-col md:flex-row gap-4 bg-background rounded-lg p-2 shadow-lg border border-border">
              <Input type="text" placeholder="What are you looking for? (e.g., LED lights, office chairs, etc.)" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-1 text-lg h-14 border-0 focus-visible:ring-0" onKeyPress={(e) => e.key === 'Enter' && handleSearch()}/>
              <Button onClick={handleSearch} disabled={isLoading} className="h-14 px-8 bg-primary hover:bg-primary-hover text-lg font-semibold">
                {isLoading ? (<div className="w-6 h-6 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"/>) : (<>
                    <Search className="w-5 h-5 mr-2"/>
                    Search
                  </>)}
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-background/80">
              <ShoppingCart className="w-5 h-5 mr-2"/>
              Post Buying Request
            </Button>
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              <Users className="w-5 h-5 mr-2"/>
              Join as Supplier
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Explore Top Categories
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover millions of products across diverse industries
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (Array.from({ length: 8 }).map((_, i) => (<CategoryCardSkeleton key={i}/>))) : (featuredCategories.map((category, index) => (<Card key={index} className="hover:shadow-md transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                      {category.icon}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.products} products
                    </p>
                  </CardContent>
                </Card>)))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              View All Categories
            </Button>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose TradeHub?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide the tools, security, and global network you need to succeed in international trade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platformFeatures.map((feature, index) => (<div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-light rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary"/>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">40M+</div>
              <div className="text-background/80">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">200K+</div>
              <div className="text-background/80">Suppliers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">190+</div>
              <div className="text-background/80">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">$2B+</div>
              <div className="text-background/80">Trade Volume</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-hover text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Trading?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join millions of businesses already trading on TradeHub
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-primary font-semibold">
              Start Buying
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Start Selling
            </Button>
          </div>
        </div>
      </section>
    </div>);
};
export default HomePage;
