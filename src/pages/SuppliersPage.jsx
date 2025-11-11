import { useState, useEffect } from "react";
import { Star, MapPin, Users, Calendar, Shield, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SupplierCardSkeleton } from "@/components/ui/loading-skeleton";
const SuppliersPage = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [hoveredSupplier, setHoveredSupplier] = useState(null);
    useEffect(() => {
        // Simulate loading
        setTimeout(() => setIsLoading(false), 1500);
    }, []);
    const mockSuppliers = [
        {
            id: 1,
            name: "TechSound Electronics Co., Ltd.",
            logo: "/api/placeholder/80/80",
            location: "Shenzhen, Guangdong, China",
            mainProducts: ["Bluetooth Headphones", "Speakers", "Audio Accessories"],
            yearsInBusiness: 8,
            totalEmployees: "101-200",
            rating: 4.8,
            reviews: 156,
            responseRate: "98%",
            verified: true,
            goldSupplier: true,
            tradeAssurance: true
        },
        {
            id: 2,
            name: "GreenLight Manufacturing Ltd.",
            logo: "/api/placeholder/80/80",
            location: "Guangzhou, Guangdong, China",
            mainProducts: ["LED Lights", "Solar Products", "Lighting Solutions"],
            yearsInBusiness: 12,
            totalEmployees: "201-500",
            rating: 4.9,
            reviews: 89,
            responseRate: "95%",
            verified: true,
            goldSupplier: false,
            tradeAssurance: true
        },
        {
            id: 3,
            name: "Fashion Forward Apparel",
            logo: "/api/placeholder/80/80",
            location: "Dongguan, Guangdong, China",
            mainProducts: ["Women's Clothing", "Men's Apparel", "Fashion Accessories"],
            yearsInBusiness: 6,
            totalEmployees: "51-100",
            rating: 4.7,
            reviews: 203,
            responseRate: "92%",
            verified: true,
            goldSupplier: true,
            tradeAssurance: false
        },
        // Add more suppliers...
    ];
    const regions = [
        "All Regions", "Asia", "Europe", "North America", "South America", "Africa", "Oceania"
    ];
    const businessTypes = [
        "All Types", "Manufacturer", "Trading Company", "Supplier", "Other"
    ];
    const SupplierCard = ({ supplier }) => {
        return (<Card className="hover:shadow-lg transition-all duration-300 cursor-pointer" onMouseEnter={() => setHoveredSupplier(supplier.id)} onMouseLeave={() => setHoveredSupplier(null)}>
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <img src={supplier.logo} alt={supplier.name} className="w-16 h-16 rounded-lg object-cover"/>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                  {supplier.name}
                </h3>
                {supplier.verified && (<Badge variant="secondary" className="bg-accent-light text-accent text-xs">
                    <Shield className="w-3 h-3 mr-1"/>
                    Verified
                  </Badge>)}
                {supplier.goldSupplier && (<Badge className="bg-warning/20 text-warning text-xs">Gold</Badge>)}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4"/>
                {supplier.location}
              </div>
            </div>
          </div>

          {/* Rating & Stats */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/>
              <span className="font-medium">{supplier.rating}</span>
              <span className="text-sm text-muted-foreground">({supplier.reviews})</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Response:</span>
              <span className="ml-1 font-medium text-accent">{supplier.responseRate}</span>
            </div>
          </div>

          {/* Main Products */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Main Products:</h4>
            <div className="flex flex-wrap gap-1">
              {supplier.mainProducts.slice(0, 3).map((product, index) => (<Badge key={index} variant="outline" className="text-xs">
                  {product}
                </Badge>))}
              {supplier.mainProducts.length > 3 && (<Badge variant="outline" className="text-xs">
                  +{supplier.mainProducts.length - 3} more
                </Badge>)}
            </div>
          </div>

          {/* Company Info */}
          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground"/>
              <span className="text-muted-foreground">{supplier.yearsInBusiness} years</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground"/>
              <span className="text-muted-foreground">{supplier.totalEmployees}</span>
            </div>
          </div>

          {/* Trade Features */}
          {supplier.tradeAssurance && (<div className="mb-4">
              <Badge variant="secondary" className="bg-primary-light text-primary text-xs">
                <Shield className="w-3 h-3 mr-1"/>
                Trade Assurance
              </Badge>
            </div>)}

          {/* Actions */}
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="flex-1">
              View Profile
            </Button>
            <Button size="sm" className="flex-1 bg-primary hover:bg-primary-hover">
              Contact Now
            </Button>
          </div>

          {/* Hover Preview */}
          {hoveredSupplier === supplier.id && (<div className="absolute top-0 left-full ml-4 w-80 bg-popover border border-border rounded-lg shadow-lg p-4 z-10">
              <h4 className="font-semibold mb-2">Company Overview</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Leading manufacturer specializing in {supplier.mainProducts[0].toLowerCase()} 
                and related products. Committed to quality and innovation.
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Founded:</span>
                  <span className="ml-1">{2024 - supplier.yearsInBusiness}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Exports:</span>
                  <span className="ml-1">60+ countries</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Capacity:</span>
                  <span className="ml-1">10K pcs/month</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Certification:</span>
                  <span className="ml-1">ISO9001</span>
                </div>
              </div>
            </div>)}
        </CardContent>
      </Card>);
    };
    return (<div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Suppliers</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Connect with verified suppliers from around the world
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
              <Input type="text" placeholder="Search suppliers, companies, or products..." className="pl-10"/>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Regions"/>
                </SelectTrigger>
                <SelectContent>
                  {regions.map((region) => (<SelectItem key={region} value={region.toLowerCase()}>
                      {region}
                    </SelectItem>))}
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Business Type"/>
                </SelectTrigger>
                <SelectContent>
                  {businessTypes.map((type) => (<SelectItem key={type} value={type.toLowerCase()}>
                      {type}
                    </SelectItem>))}
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Shield className="w-4 h-4 mr-2"/>
                Verified Only
              </Button>
            </div>
          </div>
        </div>

        {/* Filters Summary */}
        <div className="mb-6 p-4 bg-secondary/30 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Showing 1-20 of 2,847 suppliers
            </span>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Sort by:</span>
              <Select>
                <SelectTrigger className="w-32 h-8">
                  <SelectValue placeholder="Relevance"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="response">Response Rate</SelectItem>
                  <SelectItem value="years">Years in Business</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Suppliers Grid */}
        {isLoading ? (<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (<SupplierCardSkeleton key={i}/>))}
          </div>) : (<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 relative">
            {mockSuppliers.map((supplier) => (<SupplierCard key={supplier.id} supplier={supplier}/>))}
          </div>)}

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button size="sm" className="bg-primary">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <span className="px-2">...</span>
            <Button variant="outline" size="sm">15</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>

        {/* Trust Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary-light to-secondary rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Find Reliable Suppliers with Confidence
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            All suppliers are verified and offer Trade Assurance for secure transactions. 
            Start sourcing with peace of mind.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary-hover">
              Post Your Requirements
            </Button>
            <Button size="lg" variant="outline">
              Learn About Trade Assurance
            </Button>
          </div>
        </div>
      </div>
    </div>);
};
export default SuppliersPage;
