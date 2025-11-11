import { useState, useEffect } from "react";
import { Grid, List, Filter, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductCardSkeleton } from "@/components/ui/loading-skeleton";
const ProductsPage = () => {
    const [viewMode, setViewMode] = useState('grid');
    const [isLoading, setIsLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    useEffect(() => {
        // Simulate loading
        setTimeout(() => setIsLoading(false), 1500);
    }, []);
    const mockProducts = [
        {
            id: 1,
            title: "Wireless Bluetooth Headphones",
            image: "/api/placeholder/300/300",
            price: "$15.50 - $28.00",
            moq: "50 pieces",
            supplier: "TechSound Electronics",
            location: "Shenzhen, China",
            rating: 4.8,
            reviews: 156,
            verified: true
        },
        {
            id: 2,
            title: "Solar LED Street Light",
            image: "/api/placeholder/300/300",
            price: "$85.00 - $120.00",
            moq: "10 pieces",
            supplier: "GreenLight Manufacturing",
            location: "Guangzhou, China",
            rating: 4.9,
            reviews: 89,
            verified: true
        },
        // Add more products...
    ];
    const categories = [
        "Electronics", "Machinery", "Apparel", "Home & Garden",
        "Construction", "Auto Parts", "Food & Beverage", "Health"
    ];
    const ProductCard = ({ product, view }) => {
        if (view === 'list') {
            return (<Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex gap-6">
              <img src={product.image} alt={product.title} className="w-32 h-32 object-cover rounded-lg"/>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-foreground hover:text-primary cursor-pointer">
                    {product.title}
                  </h3>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{product.price}</div>
                    <div className="text-sm text-muted-foreground">MOQ: {product.moq}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/>
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                  {product.verified && (<Badge variant="secondary" className="bg-accent-light text-accent">
                      Verified
                    </Badge>)}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-muted-foreground"/>
                  <span className="text-sm text-muted-foreground">{product.location}</span>
                  <span className="text-sm font-medium text-foreground">{product.supplier}</span>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Contact Supplier
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary-hover">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>);
        }
        return (<Card className="hover:shadow-md transition-all duration-300 hover:scale-105 group cursor-pointer">
        <CardContent className="p-4">
          <div className="relative mb-3">
            <img src={product.image} alt={product.title} className="w-full h-48 object-cover rounded-lg"/>
            {product.verified && (<Badge className="absolute top-2 right-2 bg-accent-light text-accent">
                Verified
              </Badge>)}
          </div>
          
          <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.title}
          </h3>
          
          <div className="text-lg font-bold text-primary mb-1">{product.price}</div>
          <div className="text-sm text-muted-foreground mb-3">MOQ: {product.moq}</div>
          
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews})</span>
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
            <MapPin className="w-3 h-3"/>
            <span className="truncate">{product.location}</span>
          </div>

          <Button size="sm" className="w-full bg-primary hover:bg-primary-hover">
            Contact Supplier
          </Button>
        </CardContent>
      </Card>);
    };
    return (<div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Products</h1>
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex-1 max-w-md">
              <Input type="text" placeholder="Search products..." className="w-full"/>
            </div>
            
            <div className="flex items-center gap-4">
              {/* View Toggle */}
              <div className="flex items-center border border-border rounded-lg p-1">
                <Button size="sm" variant={viewMode === 'grid' ? 'default' : 'ghost'} onClick={() => setViewMode('grid')} className="h-8">
                  <Grid className="w-4 h-4"/>
                </Button>
                <Button size="sm" variant={viewMode === 'list' ? 'default' : 'ghost'} onClick={() => setViewMode('list')} className="h-8">
                  <List className="w-4 h-4"/>
                </Button>
              </div>

              {/* Sort */}
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by relevance"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile Filter Toggle */}
              <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                <Filter className="w-4 h-4 mr-2"/>
                Filters
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`w-64 space-y-6 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (<label key={category} className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-border"/>
                      <span className="text-sm">{category}</span>
                    </label>))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Price Range</h3>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input placeholder="Min" type="number"/>
                    <Input placeholder="Max" type="number"/>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Apply
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Supplier Location</h3>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="All countries"/>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="china">China</SelectItem>
                    <SelectItem value="india">India</SelectItem>
                    <SelectItem value="usa">United States</SelectItem>
                    <SelectItem value="germany">Germany</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-4 text-sm text-muted-foreground">
              Showing 1-20 of 1,247 results
            </div>

            {isLoading ? (<div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {Array.from({ length: 6 }).map((_, i) => (<ProductCardSkeleton key={i}/>))}
              </div>) : (<div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {mockProducts.map((product) => (<ProductCard key={product.id} product={product} view={viewMode}/>))}
              </div>)}

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>Previous</Button>
                <Button size="sm" className="bg-primary">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <span className="px-2">...</span>
                <Button variant="outline" size="sm">10</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>);
};
export default ProductsPage;
