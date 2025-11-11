import { useState, useEffect } from "react";
import { Calendar, MapPin, Package, Search, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
const BuyingRequestsPage = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [selectedRequest, setSelectedRequest] = useState(null);
    useEffect(() => {
        // Simulate loading
        setTimeout(() => setIsLoading(false), 1500);
    }, []);
    const mockRequests = [
        {
            id: 1,
            title: "Looking for Bluetooth Speakers with Custom Logo",
            description: "We need 5000 pieces of portable bluetooth speakers with our company logo printed. Preferred colors: black, white, blue. Need competitive pricing and samples first.",
            quantity: "5,000 pieces",
            category: "Electronics",
            location: "New York, USA",
            budget: "$15,000 - $25,000",
            deadline: "2024-02-15",
            postedDate: "2024-01-20",
            urgency: "Medium",
            buyerType: "Retailer",
            specifications: [
                "Bluetooth 5.0 connectivity",
                "Custom logo printing",
                "Battery life: 8+ hours",
                "Waterproof rating: IPX6",
                "Size: 15cm x 8cm x 8cm"
            ]
        },
        {
            id: 2,
            title: "Bulk Order for LED Strip Lights",
            description: "Looking for RGB LED strip lights for commercial installation. Need CE certified products with warranty. Ongoing monthly orders expected.",
            quantity: "10,000 meters",
            category: "Lighting",
            location: "London, UK",
            budget: "$20,000 - $35,000",
            deadline: "2024-02-28",
            postedDate: "2024-01-18",
            urgency: "High",
            buyerType: "Distributor",
            specifications: [
                "RGB color changing",
                "CE certification required",
                "12V DC operation",
                "IP65 waterproof",
                "5050 SMD LEDs"
            ]
        },
        {
            id: 3,
            title: "Smart Home Security Cameras",
            description: "Need WiFi security cameras for residential project. Looking for reliable supplier with good after-sales support.",
            quantity: "2,000 pieces",
            category: "Security",
            location: "Toronto, Canada",
            budget: "$30,000 - $50,000",
            deadline: "2024-03-10",
            postedDate: "2024-01-15",
            urgency: "Low",
            buyerType: "Project Buyer",
            specifications: [
                "1080P HD resolution",
                "Night vision capability",
                "Motion detection",
                "Mobile app control",
                "Cloud storage support"
            ]
        }
    ];
    const categories = [
        "All Categories", "Electronics", "Lighting", "Security", "Home & Garden",
        "Apparel", "Machinery", "Auto Parts", "Food & Beverage"
    ];
    const regions = [
        "All Regions", "North America", "Europe", "Asia", "South America", "Africa", "Oceania"
    ];
    const urgencyColors = {
        "High": "bg-destructive/20 text-destructive",
        "Medium": "bg-warning/20 text-warning",
        "Low": "bg-accent/20 text-accent"
    };
    const RequestCard = ({ request }) => {
        return (<Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2 hover:text-primary cursor-pointer">
                {request.title}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                {request.description}
              </p>
            </div>
            <Badge className={urgencyColors[request.urgency]}>
              {request.urgency}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-muted-foreground"/>
              <div>
                <div className="text-sm text-muted-foreground">Quantity</div>
                <div className="font-medium">{request.quantity}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground"/>
              <div>
                <div className="text-sm text-muted-foreground">Location</div>
                <div className="font-medium">{request.location}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground"/>
              <div>
                <div className="text-sm text-muted-foreground">Deadline</div>
                <div className="font-medium">{request.deadline}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="outline">{request.category}</Badge>
              <Badge variant="outline">{request.buyerType}</Badge>
              <span className="text-sm font-medium text-primary">{request.budget}</span>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary-hover">
                  <Send className="w-4 h-4 mr-2"/>
                  Send Quote
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Send Quote for: {request.title}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Request Details</h4>
                    <div className="bg-secondary/30 p-4 rounded-lg space-y-2 text-sm">
                      <div><span className="font-medium">Quantity:</span> {request.quantity}</div>
                      <div><span className="font-medium">Budget:</span> {request.budget}</div>
                      <div><span className="font-medium">Deadline:</span> {request.deadline}</div>
                      <div><span className="font-medium">Location:</span> {request.location}</div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Quote</label>
                    <Input placeholder="Enter your price per unit"/>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Message to Buyer</label>
                    <Textarea rows={4} placeholder="Describe your product offerings, lead times, and any additional information..."/>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name</label>
                    <Input placeholder="Your company name"/>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Contact Email</label>
                    <Input type="email" placeholder="your@email.com"/>
                  </div>
                  
                  <Button className="w-full bg-primary hover:bg-primary-hover">
                    Send Quote to Buyer
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="mt-4 pt-4 border-t border-border">
            <div className="text-xs text-muted-foreground">
              Posted on {request.postedDate}
            </div>
          </div>
        </CardContent>
      </Card>);
    };
    return (<div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Buying Requests</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Find business opportunities by responding to buyer requirements
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
              <Input type="text" placeholder="Search buying requests..." className="pl-10"/>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Categories"/>
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (<SelectItem key={category} value={category.toLowerCase()}>
                      {category}
                    </SelectItem>))}
                </SelectContent>
              </Select>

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
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Urgency"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">342</div>
              <div className="text-sm text-muted-foreground">Active Requests</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">89</div>
              <div className="text-sm text-muted-foreground">New This Week</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-warning">156</div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-foreground">$2.5M</div>
              <div className="text-sm text-muted-foreground">Total Value</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters Summary */}
        <div className="mb-6 p-4 bg-secondary/30 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Showing 1-3 of 342 buying requests
            </span>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Sort by:</span>
              <Select>
                <SelectTrigger className="w-32 h-8">
                  <SelectValue placeholder="Latest"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="deadline">Deadline</SelectItem>
                  <SelectItem value="budget">Budget</SelectItem>
                  <SelectItem value="quantity">Quantity</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Requests List */}
        {isLoading ? (<div className="space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (<Card key={i}>
                <CardContent className="p-6">
                  <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-8 bg-muted rounded w-32"></div>
                      <div className="h-10 bg-muted rounded w-24"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>))}
          </div>) : (<div className="space-y-6">
            {mockRequests.map((request) => (<RequestCard key={request.id} request={request}/>))}
          </div>)}

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button size="sm" className="bg-primary">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <span className="px-2">...</span>
            <Button variant="outline" size="sm">25</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary-light to-secondary rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            New to Buying Requests?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Learn how to respond effectively to buying requests and win more business opportunities.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary-hover">
              How It Works
            </Button>
            <Button size="lg" variant="outline">
              Success Tips
            </Button>
          </div>
        </div>
      </div>
    </div>);
};
export default BuyingRequestsPage;
