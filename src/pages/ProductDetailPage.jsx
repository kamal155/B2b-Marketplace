import { useState } from "react";
import { useParams } from "react-router-dom";
import { Star, MapPin, Shield, MessageCircle, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
const ProductDetailPage = () => {
    const { id } = useParams();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(100);
    const productImages = [
        "/api/placeholder/600/600",
        "/api/placeholder/600/600",
        "/api/placeholder/600/600",
        "/api/placeholder/600/600",
    ];
    const product = {
        id: 1,
        title: "High Quality Wireless Bluetooth Headphones with Noise Cancellation",
        images: productImages,
        priceRange: "$15.50 - $28.00",
        moq: "50 pieces",
        fobPrice: "$18.00",
        shippingTerms: "FOB Shenzhen",
        paymentTerms: "T/T, L/C, Western Union",
        deliveryTime: "7-15 days",
        features: [
            "Bluetooth 5.0 connectivity",
            "Active noise cancellation",
            "40-hour battery life",
            "Quick charge technology",
            "Comfortable over-ear design"
        ],
        specifications: {
            "Brand Name": "TechSound",
            "Model Number": "TS-BT500",
            "Bluetooth Version": "5.0",
            "Battery Life": "40 hours",
            "Charging Time": "2 hours",
            "Weight": "280g",
            "Color Options": "Black, White, Blue, Red",
            "Certification": "CE, FCC, RoHS"
        }
    };
    const supplier = {
        name: "TechSound Electronics Co., Ltd.",
        logo: "/api/placeholder/80/80",
        location: "Shenzhen, Guangdong, China",
        yearsInBusiness: 8,
        totalEmployees: "101-200",
        responseRate: "98%",
        responseTime: "≤1h",
        rating: 4.8,
        reviews: 156,
        verified: true,
        goldSupplier: true
    };
    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    };
    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
    };
    return (<div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-6">
          <a href="/" className="hover:text-primary">Home</a> / 
          <a href="/products" className="hover:text-primary"> Products</a> / 
          <span className="text-foreground"> Wireless Bluetooth Headphones</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-secondary rounded-lg overflow-hidden">
              <img src={productImages[currentImageIndex]} alt={product.title} className="w-full h-full object-cover"/>
              <Button variant="outline" size="sm" onClick={prevImage} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80">
                <ChevronLeft className="w-4 h-4"/>
              </Button>
              <Button variant="outline" size="sm" onClick={nextImage} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80">
                <ChevronRight className="w-4 h-4"/>
              </Button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {productImages.map((image, index) => (<button key={index} onClick={() => setCurrentImageIndex(index)} className={`aspect-square rounded-lg overflow-hidden border-2 ${index === currentImageIndex ? 'border-primary' : 'border-border'}`}>
                  <img src={image} alt="" className="w-full h-full object-cover"/>
                </button>))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-4">{product.title}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400"/>
                  <span className="font-medium">4.8</span>
                  <span className="text-muted-foreground">(156 reviews)</span>
                </div>
                <Badge variant="secondary" className="bg-accent-light text-accent">
                  <Shield className="w-3 h-3 mr-1"/>
                  Trade Assurance
                </Badge>
              </div>
            </div>

            {/* Pricing */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-sm text-muted-foreground">Price Range</div>
                    <div className="text-2xl font-bold text-primary">{product.priceRange}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">MOQ</div>
                    <div className="text-lg font-semibold">{product.moq}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-sm text-muted-foreground">FOB Price</div>
                    <div className="text-lg font-semibold">{product.fobPrice}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Delivery Time</div>
                    <div className="text-lg font-semibold">{product.deliveryTime}</div>
                  </div>
                </div>

                <Separator className="my-4"/>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">Quantity:</span>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(50, quantity - 10))}>
                        -
                      </Button>
                      <span className="w-16 text-center">{quantity}</span>
                      <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 10)}>
                        +
                      </Button>
                      <span className="text-sm text-muted-foreground">pieces</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="flex-1 bg-primary hover:bg-primary-hover">
                      <MessageCircle className="w-4 h-4 mr-2"/>
                      Contact Supplier
                    </Button>
                    <Button variant="outline" size="lg">
                      <Heart className="w-4 h-4"/>
                    </Button>
                    <Button variant="outline" size="lg">
                      <Share2 className="w-4 h-4"/>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Supplier Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img src={supplier.logo} alt={supplier.name} className="w-16 h-16 rounded-lg object-cover"/>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{supplier.name}</h3>
                      {supplier.verified && (<Badge variant="secondary" className="bg-accent-light text-accent text-xs">
                          Verified
                        </Badge>)}
                      {supplier.goldSupplier && (<Badge className="bg-warning/20 text-warning text-xs">Gold</Badge>)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4"/>
                      {supplier.location}
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Response Rate:</span>
                        <span className="font-medium ml-1">{supplier.responseRate}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Response Time:</span>
                        <span className="font-medium ml-1">{supplier.responseTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View Supplier Profile
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="details">Product Details</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews (156)</TabsTrigger>
              <TabsTrigger value="supplier">Supplier Info</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Product Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (<li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>{feature}</span>
                      </li>))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Technical Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (<div key={key} className="flex justify-between py-2 border-b border-border last:border-0">
                        <span className="font-medium">{key}:</span>
                        <span className="text-muted-foreground">{value}</span>
                      </div>))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold">4.8</div>
                      <div className="flex items-center gap-1 justify-center">
                        {[1, 2, 3, 4, 5].map((star) => (<Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400"/>))}
                      </div>
                      <div className="text-sm text-muted-foreground">156 reviews</div>
                    </div>
                    <div className="flex-1">
                      {[5, 4, 3, 2, 1].map((rating) => (<div key={rating} className="flex items-center gap-2 mb-1">
                          <span className="text-sm w-8">{rating}★</span>
                          <div className="flex-1 bg-secondary h-2 rounded-full">
                            <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${rating === 5 ? 70 : rating === 4 ? 20 : 5}%` }}></div>
                          </div>
                          <span className="text-sm text-muted-foreground w-8">
                            {rating === 5 ? '70%' : rating === 4 ? '20%' : '5%'}
                          </span>
                        </div>))}
                    </div>
                  </div>
                  <div className="text-center text-muted-foreground">
                    Customer reviews will be displayed here
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="supplier" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Supplier Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Company Details</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Years in Business:</span>
                          <span className="ml-2">{supplier.yearsInBusiness} years</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total Employees:</span>
                          <span className="ml-2">{supplier.totalEmployees}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <span className="ml-2">{supplier.location}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Response Performance</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Response Rate:</span>
                          <span className="ml-2 font-medium text-accent">{supplier.responseRate}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Response Time:</span>
                          <span className="ml-2 font-medium text-accent">{supplier.responseTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>);
};
export default ProductDetailPage;
