import { useState } from "react";
import { useParams } from "react-router-dom";
import { Star, MapPin, Users, Calendar, Shield, Globe, Award, MessageCircle, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCardSkeleton } from "@/components/ui/loading-skeleton";
const SupplierDetailPage = () => {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(false);
    const supplier = {
        id: 1,
        name: "TechSound Electronics Co., Ltd.",
        logo: "/api/placeholder/120/120",
        banner: "/api/placeholder/1200/300",
        location: "Shenzhen, Guangdong, China",
        address: "Building A, Tech Park, Nanshan District, Shenzhen, Guangdong, China",
        founded: 2016,
        yearsInBusiness: 8,
        totalEmployees: "101-200",
        rating: 4.8,
        reviews: 156,
        responseRate: "98%",
        responseTime: "≤1h",
        verified: true,
        goldSupplier: true,
        tradeAssurance: true,
        description: "TechSound Electronics is a leading manufacturer specializing in consumer electronics, particularly audio products. We have been serving global markets for over 8 years with a commitment to quality, innovation, and customer satisfaction.",
        mainProducts: [
            "Bluetooth Headphones",
            "Wireless Speakers",
            "Audio Accessories",
            "Smart Audio Devices",
            "Gaming Headsets"
        ],
        certifications: ["ISO9001", "CE", "FCC", "RoHS", "BSCI"],
        exportMarkets: ["North America", "Europe", "Southeast Asia", "Middle East"],
        productionCapacity: "50,000 pcs/month",
        contact: {
            person: "Alice Wang",
            position: "Sales Manager",
            phone: "+86 755 1234 5678",
            email: "alice@techsound.com",
            whatsapp: "+86 137 1234 5678"
        }
    };
    const supplierProducts = [
        {
            id: 1,
            title: "Wireless Bluetooth Headphones",
            image: "/api/placeholder/300/300",
            price: "$15.50 - $28.00",
            moq: "50 pieces"
        },
        {
            id: 2,
            title: "Portable Bluetooth Speaker",
            image: "/api/placeholder/300/300",
            price: "$12.00 - $25.00",
            moq: "100 pieces"
        },
        {
            id: 3,
            title: "Gaming Headset with RGB",
            image: "/api/placeholder/300/300",
            price: "$18.00 - $35.00",
            moq: "30 pieces"
        },
        {
            id: 4,
            title: "Wireless Charging Speaker",
            image: "/api/placeholder/300/300",
            price: "$22.00 - $45.00",
            moq: "50 pieces"
        }
    ];
    return (<div className="min-h-screen bg-background">
      {/* Banner */}
      <div className="relative h-64 bg-gradient-to-r from-primary-light to-secondary">
        <img src={supplier.banner} alt="Company banner" className="w-full h-full object-cover opacity-20"/>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"/>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Header */}
        <div className="relative -mt-16 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex items-start gap-4">
                  <img src={supplier.logo} alt={supplier.name} className="w-24 h-24 rounded-lg object-cover border-4 border-background shadow-lg"/>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-2xl font-bold text-foreground">{supplier.name}</h1>
                      {supplier.verified && (<Badge variant="secondary" className="bg-accent-light text-accent">
                          <Shield className="w-3 h-3 mr-1"/>
                          Verified
                        </Badge>)}
                      {supplier.goldSupplier && (<Badge className="bg-warning/20 text-warning">
                          <Award className="w-3 h-3 mr-1"/>
                          Gold Supplier
                        </Badge>)}
                    </div>
                    
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400"/>
                        <span className="font-medium">{supplier.rating}</span>
                        <span className="text-muted-foreground">({supplier.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground"/>
                        <span className="text-muted-foreground">{supplier.location}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground"/>
                        <span className="text-muted-foreground">{supplier.yearsInBusiness} years in business</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground"/>
                        <span className="text-muted-foreground">{supplier.totalEmployees} employees</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Response Rate:</span>
                        <span className="ml-1 font-medium text-accent">{supplier.responseRate}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Response Time:</span>
                        <span className="ml-1 font-medium text-accent">{supplier.responseTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Actions */}
                <div className="lg:w-80 space-y-3">
                  <Button className="w-full bg-primary hover:bg-primary-hover" size="lg">
                    <MessageCircle className="w-4 h-4 mr-2"/>
                    Contact Supplier
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4 mr-2"/>
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="w-4 h-4 mr-2"/>
                      Email
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="capabilities">Capabilities</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Company Description */}
              <div className="lg:col-span-2">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Company Profile</h3>
                    <p className="text-muted-foreground mb-4">{supplier.description}</p>
                    
                    <h4 className="font-medium mb-3">Main Products</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {supplier.mainProducts.map((product, index) => (<Badge key={index} variant="outline">
                          {product}
                        </Badge>))}
                    </div>

                    <h4 className="font-medium mb-3">Export Markets</h4>
                    <div className="flex flex-wrap gap-2">
                      {supplier.exportMarkets.map((market, index) => (<Badge key={index} variant="secondary" className="bg-primary-light text-primary">
                          <Globe className="w-3 h-3 mr-1"/>
                          {market}
                        </Badge>))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Company Stats */}
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Company Statistics</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Founded</span>
                        <span className="font-medium">{supplier.founded}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Employees</span>
                        <span className="font-medium">{supplier.totalEmployees}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Production Capacity</span>
                        <span className="font-medium">{supplier.productionCapacity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Export Percentage</span>
                        <span className="font-medium">80%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Trade Capabilities</h3>
                    <div className="space-y-3">
                      {supplier.tradeAssurance && (<div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-accent"/>
                          <span className="text-sm">Trade Assurance</span>
                        </div>)}
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-primary"/>
                        <span className="text-sm">Global Shipping</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-warning"/>
                        <span className="text-sm">Quality Guaranteed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="products" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">Our Products</h3>
                  <Button variant="outline">View All Products</Button>
                </div>
                
                {isLoading ? (<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {Array.from({ length: 4 }).map((_, i) => (<ProductCardSkeleton key={i}/>))}
                  </div>) : (<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {supplierProducts.map((product) => (<Card key={product.id} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-4">
                          <img src={product.image} alt={product.title} className="w-full h-40 object-cover rounded-lg mb-3"/>
                          <h4 className="font-medium text-foreground mb-2 line-clamp-2">
                            {product.title}
                          </h4>
                          <div className="text-lg font-bold text-primary mb-1">
                            {product.price}
                          </div>
                          <div className="text-sm text-muted-foreground mb-3">
                            MOQ: {product.moq}
                          </div>
                          <Button size="sm" className="w-full">
                            View Details
                          </Button>
                        </CardContent>
                      </Card>))}
                  </div>)}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="capabilities" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Manufacturing Capabilities</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Production Capacity</h4>
                      <p className="text-muted-foreground">{supplier.productionCapacity}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Lead Time</h4>
                      <p className="text-muted-foreground">Sample: 3-7 days, Mass production: 15-25 days</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">OEM/ODM Service</h4>
                      <p className="text-muted-foreground">Available with professional R&D team</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Quality Control</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">QC Process</h4>
                      <p className="text-muted-foreground">IQC → IPQC → FQC → OQC → Shipment</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Testing Equipment</h4>
                      <p className="text-muted-foreground">Professional audio testing lab with anechoic chamber</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Quality Standards</h4>
                      <p className="text-muted-foreground">ISO9001:2015 certified quality management system</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="certifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-6">Certifications & Standards</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {supplier.certifications.map((cert, index) => (<div key={index} className="text-center p-4 border border-border rounded-lg">
                      <div className="w-16 h-16 bg-primary-light rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Award className="w-8 h-8 text-primary"/>
                      </div>
                      <div className="font-medium text-sm">{cert}</div>
                    </div>))}
                </div>
                
                <div className="mt-8">
                  <h4 className="font-semibold mb-4">Factory Audit Reports</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <h5 className="font-medium mb-2">BSCI Audit Report</h5>
                        <p className="text-sm text-muted-foreground mb-3">
                          Business Social Compliance Initiative certification ensuring ethical manufacturing
                        </p>
                        <Button variant="outline" size="sm">Download Report</Button>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <h5 className="font-medium mb-2">ISO9001 Certificate</h5>
                        <p className="text-sm text-muted-foreground mb-3">
                          Quality management system certification for consistent product quality
                        </p>
                        <Button variant="outline" size="sm">Download Certificate</Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Contact Person</h4>
                      <p className="text-muted-foreground">{supplier.contact.person}</p>
                      <p className="text-sm text-muted-foreground">{supplier.contact.position}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Phone</h4>
                      <p className="text-muted-foreground">{supplier.contact.phone}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Email</h4>
                      <p className="text-muted-foreground">{supplier.contact.email}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">WhatsApp</h4>
                      <p className="text-muted-foreground">{supplier.contact.whatsapp}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Company Address</h4>
                      <p className="text-muted-foreground">{supplier.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Send Inquiry</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Subject</label>
                      <input type="text" className="w-full p-3 border border-border rounded-lg" placeholder="Product inquiry"/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message</label>
                      <textarea rows={6} className="w-full p-3 border border-border rounded-lg" placeholder="Please provide details about your requirements..."/>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Email</label>
                      <input type="email" className="w-full p-3 border border-border rounded-lg" placeholder="your@email.com"/>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary-hover">
                      Send Inquiry
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>);
};
export default SupplierDetailPage;
