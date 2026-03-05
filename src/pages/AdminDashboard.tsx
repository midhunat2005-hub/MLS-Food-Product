import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  IndianRupee,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Settings,
  Route,
  LogOut,
  Save,
  Link as LinkIcon
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { products as initialProducts } from "@/data/products";

// Admin email for access control
const ADMIN_EMAIL = "admin@gmail.com";

// Default route configuration
const defaultRoutes = [
  { id: "home", name: "Home Page", path: "/", enabled: true, customPath: "" },
  { id: "shop", name: "Shop Page", path: "/shop", enabled: true, customPath: "" },
  { id: "about", name: "About Page", path: "/about", enabled: true, customPath: "" },
  { id: "contact", name: "Contact Page", path: "/contact", enabled: true, customPath: "" },
  { id: "cart", name: "Cart Page", path: "/cart", enabled: true, customPath: "" },
  { id: "checkout", name: "Checkout Page", path: "/checkout", enabled: true, customPath: "" },
  { id: "wishlist", name: "Wishlist Page", path: "/wishlist", enabled: true, customPath: "" },
  { id: "product", name: "Product Detail", path: "/product/:id", enabled: true, customPath: "" },
];

// Mock data for orders
const mockOrders = [
  { id: "ORD001", customer: "Rahul Sharma", email: "rahul@email.com", total: 1250, status: "Delivered", date: "2026-01-24", items: 3 },
  { id: "ORD002", customer: "Priya Patel", email: "priya@email.com", total: 890, status: "Processing", date: "2026-01-24", items: 2 },
  { id: "ORD003", customer: "Amit Kumar", email: "amit@email.com", total: 2100, status: "Shipped", date: "2026-01-23", items: 5 },
  { id: "ORD004", customer: "Sneha Reddy", email: "sneha@email.com", total: 450, status: "Pending", date: "2026-01-23", items: 1 },
  { id: "ORD005", customer: "Vikram Singh", email: "vikram@email.com", total: 1780, status: "Delivered", date: "2026-01-22", items: 4 },
  { id: "ORD006", customer: "Anita Gupta", email: "anita@email.com", total: 3200, status: "Processing", date: "2026-01-22", items: 6 },
  { id: "ORD007", customer: "Ravi Verma", email: "ravi@email.com", total: 560, status: "Cancelled", date: "2026-01-21", items: 2 },
  { id: "ORD008", customer: "Meera Joshi", email: "meera@email.com", total: 1450, status: "Delivered", date: "2026-01-21", items: 3 },
];

// Mock data for users/customers
const mockUsers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@email.com", orders: 5, totalSpent: 4500, joinDate: "2025-12-15", status: "Active" },
  { id: 2, name: "Priya Patel", email: "priya@email.com", orders: 3, totalSpent: 2800, joinDate: "2025-12-20", status: "Active" },
  { id: 3, name: "Amit Kumar", email: "amit@email.com", orders: 8, totalSpent: 7200, joinDate: "2025-11-10", status: "Active" },
  { id: 4, name: "Sneha Reddy", email: "sneha@email.com", orders: 2, totalSpent: 1200, joinDate: "2026-01-05", status: "Active" },
  { id: 5, name: "Vikram Singh", email: "vikram@email.com", orders: 6, totalSpent: 5600, joinDate: "2025-10-22", status: "Inactive" },
  { id: 6, name: "Anita Gupta", email: "anita@email.com", orders: 4, totalSpent: 3900, joinDate: "2025-11-28", status: "Active" },
];

const AdminDashboard = () => {
  const { logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [orders, setOrders] = useState(mockOrders);
  const [users] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [routes, setRoutes] = useState(() => {
    const saved = localStorage.getItem("adminRoutes");
    return saved ? JSON.parse(saved) : defaultRoutes;
  });
  const [videos, setVideos] = useState(() => {
    const saved = localStorage.getItem("adminVideos");
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        title: "Health Mix Preparation",
        thumbnail: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400&h=600&fit=crop"
      },
      {
        id: 2,
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        title: "Fresh Ingredients",
        thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=600&fit=crop"
      },
      {
        id: 3,
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        title: "Packaging Process",
        thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=600&fit=crop"
      },
      {
        id: 4,
        url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        title: "Customer Reviews",
        thumbnail: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=600&fit=crop"
      }
    ];
  });
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<any>(null);
  const [newVideo, setNewVideo] = useState({
    url: "",
    title: "",
    thumbnail: ""
  });
  const [carouselSlides, setCarouselSlides] = useState(() => {
    const saved = localStorage.getItem("adminCarouselSlides");
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800",
        title: 'Premium Health Mixes',
        subtitle: 'Up to 30% OFF',
        description: 'Start your wellness journey with our bestselling products',
        bgColor: 'from-purple-600 to-pink-500',
      },
      {
        id: 2,
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800",
        title: 'New Arrivals',
        subtitle: 'Fresh & Natural',
        description: 'Discover our latest range of organic health products',
        bgColor: 'from-violet-600 to-purple-500',
      },
      {
        id: 3,
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800",
        title: 'Buy 2 Get 1 Free',
        subtitle: 'Limited Time Offer',
        description: 'Stock up on your favorite health mixes today',
        bgColor: 'from-indigo-600 to-violet-500',
      }
    ];
  });
  const [isAddSlideOpen, setIsAddSlideOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<any>(null);
  const [newSlide, setNewSlide] = useState({
    image: "",
    title: "",
    subtitle: "",
    description: "",
    bgColor: "from-purple-600 to-pink-500"
  });
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "",
    subCategory: "",
    image: "",
    inStock: true,
    rating: "4.5",
    reviews: "0"
  });

  const [bestMovingProducts, setBestMovingProducts] = useState<string[]>(() => {
    const saved = localStorage.getItem("bestMovingProducts");
    return saved ? JSON.parse(saved) : products.slice(0, 4).map(p => p.id);
  });

  // Check for admin session
  const adminSession = localStorage.getItem("adminSession");

  // Redirect if not admin
  if (!adminSession) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("adminSession");
    logout();
    navigate("/");
  };

  // Save routes to localStorage
  const handleSaveRoutes = () => {
    localStorage.setItem("adminRoutes", JSON.stringify(routes));
    toast({
      title: "Routes Saved",
      description: "Route configuration has been updated. Refresh the page to apply changes.",
    });
  };

  const handleRouteChange = (routeId: string, field: string, value: any) => {
    setRoutes(routes.map((route: any) => 
      route.id === routeId ? { ...route, [field]: value } : route
    ));
  };

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalUsers = users.length;
  const pendingOrders = orders.filter(o => o.status === "Pending" || o.status === "Processing").length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-green-100 text-green-800";
      case "Shipped": return "bg-blue-100 text-blue-800";
      case "Processing": return "bg-yellow-100 text-yellow-800";
      case "Pending": return "bg-orange-100 text-orange-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const product = {
      id: products.length + 1,
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      originalPrice: newProduct.originalPrice ? parseFloat(newProduct.originalPrice) : undefined,
      description: newProduct.description,
      category: newProduct.category,
      image: newProduct.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
      inStock: newProduct.inStock,
      rating: parseFloat(newProduct.rating),
      reviews: parseInt(newProduct.reviews)
    };

    setProducts([...products, product]);
    setNewProduct({
      name: "",
      price: "",
      originalPrice: "",
      description: "",
      category: "",
      image: "",
      inStock: true,
      rating: "4.5",
      reviews: "0"
    });
    setIsAddProductOpen(false);
    toast({
      title: "Product Added",
      description: `${product.name} has been added successfully.`
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p: any) => p.id !== productId));
    toast({
      title: "Product Deleted",
      description: "Product has been removed successfully."
    });
  };

  const handleAddVideo = () => {
    if (!newVideo.url || !newVideo.title || !newVideo.thumbnail) {
      toast({
        title: "Error",
        description: "Please fill in all video fields",
        variant: "destructive"
      });
      return;
    }

    const video = {
      id: videos.length + 1,
      url: newVideo.url,
      title: newVideo.title,
      thumbnail: newVideo.thumbnail
    };

    const updatedVideos = [...videos, video];
    setVideos(updatedVideos);
    localStorage.setItem("adminVideos", JSON.stringify(updatedVideos));
    setNewVideo({ url: "", title: "", thumbnail: "" });
    setIsAddVideoOpen(false);
    toast({
      title: "Video Added",
      description: `${video.title} has been added successfully.`
    });
  };

  const handleUpdateVideo = () => {
    if (!editingVideo) return;

    const updatedVideos = videos.map((v: any) => 
      v.id === editingVideo.id ? editingVideo : v
    );
    setVideos(updatedVideos);
    localStorage.setItem("adminVideos", JSON.stringify(updatedVideos));
    setEditingVideo(null);
    toast({
      title: "Video Updated",
      description: "Video has been updated successfully."
    });
  };

  const handleDeleteVideo = (videoId: number) => {
    const updatedVideos = videos.filter((v: any) => v.id !== videoId);
    setVideos(updatedVideos);
    localStorage.setItem("adminVideos", JSON.stringify(updatedVideos));
    toast({
      title: "Video Deleted",
      description: "Video has been removed successfully."
    });
  };

  const handleAddSlide = () => {
    if (!newSlide.image || !newSlide.title || !newSlide.subtitle) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const slide = {
      id: carouselSlides.length + 1,
      image: newSlide.image,
      title: newSlide.title,
      subtitle: newSlide.subtitle,
      description: newSlide.description,
      bgColor: newSlide.bgColor
    };

    const updatedSlides = [...carouselSlides, slide];
    setCarouselSlides(updatedSlides);
    localStorage.setItem("adminCarouselSlides", JSON.stringify(updatedSlides));
    setNewSlide({ image: "", title: "", subtitle: "", description: "", bgColor: "from-purple-600 to-pink-500" });
    setIsAddSlideOpen(false);
    toast({
      title: "Slide Added",
      description: `${slide.title} has been added to the carousel.`
    });
  };

  const handleUpdateSlide = () => {
    if (!editingSlide) return;

    const updatedSlides = carouselSlides.map((s: any) => 
      s.id === editingSlide.id ? editingSlide : s
    );
    setCarouselSlides(updatedSlides);
    localStorage.setItem("adminCarouselSlides", JSON.stringify(updatedSlides));
    setEditingSlide(null);
    toast({
      title: "Slide Updated",
      description: "Carousel slide has been updated successfully."
    });
  };

  const handleDeleteSlide = (slideId: number) => {
    const updatedSlides = carouselSlides.filter((s: any) => s.id !== slideId);
    setCarouselSlides(updatedSlides);
    localStorage.setItem("adminCarouselSlides", JSON.stringify(updatedSlides));
    toast({
      title: "Slide Deleted",
      description: "Carousel slide has been removed successfully."
    });
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast({
      title: "Order Updated",
      description: `Order ${orderId} status changed to ${newStatus}`
    });
  };

  const handleToggleBestMoving = (productId: string) => {
    const newBestMoving = bestMovingProducts.includes(productId)
      ? bestMovingProducts.filter(id => id !== productId)
      : [...bestMovingProducts, productId];
    
    setBestMovingProducts(newBestMoving);
    localStorage.setItem("bestMovingProducts", JSON.stringify(newBestMoving));
    toast({
      title: "Best Moving Updated",
      description: bestMovingProducts.includes(productId)
        ? "Product removed from Best Moving"
        : "Product added to Best Moving"
    });
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Admin Header */}
      <header className="bg-purple-900 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="h-8 w-8" />
              <span className="font-bold text-xl">MLS Admin Panel</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-purple-200 text-sm hidden md:block">
                Welcome, Admin
              </span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="text-white hover:bg-purple-800"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
              <IndianRupee className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3" /> +12.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Orders</CardTitle>
              <ShoppingCart className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalOrders}</div>
              <p className="text-xs text-orange-600 mt-1">
                {pendingOrders} orders pending
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Products</CardTitle>
              <Package className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProducts}</div>
              <p className="text-xs text-gray-600 mt-1">
                {products.filter(p => p.inStock).length} in stock
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Customers</CardTitle>
              <Users className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsers}</div>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3" /> +5 new this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 gap-2">
            <TabsTrigger value="orders" className="gap-2">
              <ShoppingCart className="h-4 w-4" /> 
              <span className="hidden sm:inline">Orders</span>
            </TabsTrigger>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" /> 
              <span className="hidden sm:inline">Products</span>
            </TabsTrigger>
            <TabsTrigger value="best-moving" className="gap-2 bg-gradient-to-r from-green-100 to-emerald-100 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Best Moving</span>
            </TabsTrigger>
            <TabsTrigger value="carousel" className="gap-2 bg-gradient-to-r from-purple-100 to-pink-100 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="hidden sm:inline">Carousel</span>
            </TabsTrigger>
            <TabsTrigger value="videos" className="gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span className="hidden sm:inline">Videos</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" /> 
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="h-4 w-4" /> 
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Manage and track all customer orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Items</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{order.customer}</p>
                              <p className="text-sm text-gray-500">{order.email}</p>
                            </div>
                          </TableCell>
                          <TableCell>{order.items}</TableCell>
                          <TableCell>₹{order.total}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Select
                                defaultValue={order.status}
                                onValueChange={(value) => handleUpdateOrderStatus(order.id, value)}
                              >
                                <SelectTrigger className="w-[130px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Pending">Pending</SelectItem>
                                  <SelectItem value="Processing">Processing</SelectItem>
                                  <SelectItem value="Shipped">Shipped</SelectItem>
                                  <SelectItem value="Delivered">Delivered</SelectItem>
                                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Product Management</CardTitle>
                    <CardDescription>Add, edit, or remove products from your catalog</CardDescription>
                  </div>
                  <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2 bg-purple-600 hover:bg-purple-700">
                        <Plus className="h-4 w-4" /> Add Product
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New Product</DialogTitle>
                        <DialogDescription>
                          Fill in the details to add a new product to your catalog.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name">Product Name *</Label>
                          <Input
                            id="name"
                            value={newProduct.name}
                            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                            placeholder="Enter product name"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="price">Price (₹) *</Label>
                            <Input
                              id="price"
                              type="number"
                              value={newProduct.price}
                              onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                              placeholder="299"
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="originalPrice">Original Price (₹)</Label>
                            <Input
                              id="originalPrice"
                              type="number"
                              value={newProduct.originalPrice}
                              onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})}
                              placeholder="399"
                            />
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="category">Category *</Label>
                          <Select
                            value={newProduct.category}
                            onValueChange={(value) => {
                              setNewProduct({...newProduct, category: value, subCategory: ""});
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Health Mix">Health Mix</SelectItem>
                              <SelectItem value="Immunity">Immunity</SelectItem>
                              <SelectItem value="Protein">Protein</SelectItem>
                              <SelectItem value="Kids">Kids</SelectItem>
                              <SelectItem value="Diabetic Care">Diabetic Care</SelectItem>
                              <SelectItem value="Weight Management">Weight Management</SelectItem>
                              <SelectItem value="Body Care">Body Care</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        {newProduct.category === "Body Care" && (
                          <div className="grid gap-2">
                            <Label htmlFor="subCategory">Sub Category *</Label>
                            <Select
                              value={newProduct.subCategory}
                              onValueChange={(value) => setNewProduct({...newProduct, subCategory: value})}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select sub category" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Hair Care">Hair Care</SelectItem>
                                <SelectItem value="Skin Care">Skin Care</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                        <div className="grid gap-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={newProduct.description}
                            onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                            placeholder="Enter product description"
                            rows={3}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="image">Image URL</Label>
                          <Input
                            id="image"
                            value={newProduct.image}
                            onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddProductOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleAddProduct} className="bg-purple-600 hover:bg-purple-700">
                          Add Product
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {/* Search */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Best Moving</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.map((product) => {
                        const isBestMoving = bestMovingProducts.includes(product.id);
                        return (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-12 h-12 rounded-md object-cover"
                              />
                              <div>
                                <p className="font-medium">{product.name}</p>
                                <p className="text-sm text-gray-500 line-clamp-1">
                                  {product.description}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="capitalize">
                              {product.category}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">₹{product.price}</p>
                              {product.originalPrice && (
                                <p className="text-sm text-gray-500 line-through">
                                  ₹{product.originalPrice}
                                </p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                              {product.inStock ? "In Stock" : "Out of Stock"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <span className="text-yellow-500">★</span>
                              <span>{product.rating}</span>
                              <span className="text-gray-400">({product.reviews})</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant={isBestMoving ? "default" : "outline"}
                              size="sm"
                              onClick={() => handleToggleBestMoving(product.id)}
                              className={isBestMoving ? "bg-green-600 hover:bg-green-700 gap-1" : "gap-1"}
                            >
                              <TrendingUp className="h-3 w-3" />
                              {isBestMoving ? "Best Moving" : "Add to Best"}
                            </Button>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )})}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Best Moving Products Tab */}
          <TabsContent value="best-moving">
            <Card className="border-2 border-green-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  <div>
                    <CardTitle>Best Moving Products</CardTitle>
                    <CardDescription>
                      Select up to 8 products to display in the "Best Moving Products" section on the homepage
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Selected:</strong> {bestMovingProducts.length} products
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Click on products below to add or remove them from Best Moving Products
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => {
                    const isSelected = bestMovingProducts.includes(product.id);
                    return (
                      <div
                        key={product.id}
                        onClick={() => handleToggleBestMoving(product.id)}
                        className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${
                          isSelected
                            ? 'border-green-500 bg-green-50 shadow-md'
                            : 'border-gray-200 hover:border-green-300 hover:shadow'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
                            <p className="text-xs text-gray-600 mb-2">{product.category}</p>
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-green-600">₹{product.price}</span>
                              {isSelected && (
                                <Badge className="bg-green-600">
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                  Selected
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {bestMovingProducts.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <TrendingUp className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>No products selected. Click on products above to add them.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Carousel Tab */}
          <TabsContent value="carousel">
            <Card className="border-2 border-purple-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-purple-900">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Hero Carousel Management
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Manage homepage hero banner carousel slides with images and promotional content
                    </CardDescription>
                  </div>
                  <Dialog open={isAddSlideOpen} onOpenChange={setIsAddSlideOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                        <Plus className="h-4 w-4" /> Add Slide
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New Slide</DialogTitle>
                        <DialogDescription>Add a new slide to the homepage carousel</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="slide-title">Title</Label>
                          <Input
                            id="slide-title"
                            placeholder="e.g., Premium Health Mixes"
                            value={newSlide.title}
                            onChange={(e) => setNewSlide({ ...newSlide, title: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="slide-subtitle">Subtitle</Label>
                          <Input
                            id="slide-subtitle"
                            placeholder="e.g., Up to 30% OFF"
                            value={newSlide.subtitle}
                            onChange={(e) => setNewSlide({ ...newSlide, subtitle: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="slide-description">Description</Label>
                          <Textarea
                            id="slide-description"
                            placeholder="e.g., Start your wellness journey..."
                            value={newSlide.description}
                            onChange={(e) => setNewSlide({ ...newSlide, description: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="slide-image">Image URL</Label>
                          <Input
                            id="slide-image"
                            placeholder="https://example.com/image.jpg"
                            value={newSlide.image}
                            onChange={(e) => setNewSlide({ ...newSlide, image: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="slide-bgcolor">Background Gradient</Label>
                          <Select
                            value={newSlide.bgColor}
                            onValueChange={(value) => setNewSlide({ ...newSlide, bgColor: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="from-purple-600 to-pink-500">Purple to Pink</SelectItem>
                              <SelectItem value="from-violet-600 to-purple-500">Violet to Purple</SelectItem>
                              <SelectItem value="from-indigo-600 to-violet-500">Indigo to Violet</SelectItem>
                              <SelectItem value="from-purple-700 to-indigo-500">Dark Purple to Indigo</SelectItem>
                              <SelectItem value="from-fuchsia-600 to-purple-500">Fuchsia to Purple</SelectItem>
                              <SelectItem value="from-blue-600 to-indigo-500">Blue to Indigo</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={handleAddSlide} className="bg-purple-600 hover:bg-purple-700">
                          Add Slide
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {carouselSlides.map((slide: any) => (
                    <Card key={slide.id} className="overflow-hidden">
                      <div className={`aspect-video relative bg-gradient-to-r ${slide.bgColor}`}>
                        <img 
                          src={slide.image} 
                          alt={slide.title}
                          className="w-full h-full object-cover mix-blend-overlay"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-white text-center p-4">
                            <h3 className="text-2xl font-bold">{slide.title}</h3>
                            <p className="text-sm mt-1">{slide.subtitle}</p>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        {editingSlide?.id === slide.id ? (
                          <div className="space-y-3">
                            <Input
                              value={editingSlide.title}
                              onChange={(e) => setEditingSlide({ ...editingSlide, title: e.target.value })}
                              placeholder="Title"
                            />
                            <Input
                              value={editingSlide.subtitle}
                              onChange={(e) => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                              placeholder="Subtitle"
                            />
                            <Textarea
                              value={editingSlide.description}
                              onChange={(e) => setEditingSlide({ ...editingSlide, description: e.target.value })}
                              placeholder="Description"
                            />
                            <Input
                              value={editingSlide.image}
                              onChange={(e) => setEditingSlide({ ...editingSlide, image: e.target.value })}
                              placeholder="Image URL"
                            />
                            <Select
                              value={editingSlide.bgColor}
                              onValueChange={(value) => setEditingSlide({ ...editingSlide, bgColor: value })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="from-purple-600 to-pink-500">Purple to Pink</SelectItem>
                                <SelectItem value="from-violet-600 to-purple-500">Violet to Purple</SelectItem>
                                <SelectItem value="from-indigo-600 to-violet-500">Indigo to Violet</SelectItem>
                                <SelectItem value="from-purple-700 to-indigo-500">Dark Purple to Indigo</SelectItem>
                                <SelectItem value="from-fuchsia-600 to-purple-500">Fuchsia to Purple</SelectItem>
                              </SelectContent>
                            </Select>
                            <div className="flex gap-2">
                              <Button size="sm" onClick={handleUpdateSlide} className="flex-1">
                                <Save className="h-4 w-4 mr-1" /> Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => setEditingSlide(null)} className="flex-1">
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="text-sm text-gray-600 mb-3">{slide.description}</p>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingSlide(slide)}
                                className="flex-1"
                              >
                                <Edit className="h-4 w-4 mr-1" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteSlide(slide.id)}
                                className="flex-1"
                              >
                                <Trash2 className="h-4 w-4 mr-1" /> Delete
                              </Button>
                            </div>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {carouselSlides.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    No carousel slides yet. Click "Add Slide" to get started.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <Card className="border-2 border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-blue-900">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Portrait Videos Management
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Manage homepage portrait videos section - Add/edit video URLs and thumbnails
                    </CardDescription>
                  </div>
                  <Dialog open={isAddVideoOpen} onOpenChange={setIsAddVideoOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                        <Plus className="h-4 w-4" /> Add Video
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New Video</DialogTitle>
                        <DialogDescription>Add a new video to the homepage section</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="video-title">Video Title</Label>
                          <Input
                            id="video-title"
                            placeholder="e.g., Health Mix Preparation"
                            value={newVideo.title}
                            onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="video-url">Video URL</Label>
                          <Input
                            id="video-url"
                            placeholder="https://example.com/video.mp4"
                            value={newVideo.url}
                            onChange={(e) => setNewVideo({ ...newVideo, url: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="video-thumbnail">Thumbnail URL</Label>
                          <Input
                            id="video-thumbnail"
                            placeholder="https://example.com/image.jpg"
                            value={newVideo.thumbnail}
                            onChange={(e) => setNewVideo({ ...newVideo, thumbnail: e.target.value })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={handleAddVideo} className="bg-purple-600 hover:bg-purple-700">
                          Add Video
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {videos.map((video: any) => (
                    <Card key={video.id} className="overflow-hidden">
                      <div className="aspect-[9/16] relative">
                        <img 
                          src={video.thumbnail} 
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        {editingVideo?.id === video.id ? (
                          <div className="space-y-3">
                            <Input
                              value={editingVideo.title}
                              onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                              placeholder="Title"
                            />
                            <Input
                              value={editingVideo.url}
                              onChange={(e) => setEditingVideo({ ...editingVideo, url: e.target.value })}
                              placeholder="Video URL"
                            />
                            <Input
                              value={editingVideo.thumbnail}
                              onChange={(e) => setEditingVideo({ ...editingVideo, thumbnail: e.target.value })}
                              placeholder="Thumbnail URL"
                            />
                            <div className="flex gap-2">
                              <Button size="sm" onClick={handleUpdateVideo} className="flex-1">
                                <Save className="h-4 w-4 mr-1" /> Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => setEditingVideo(null)} className="flex-1">
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <h3 className="font-semibold mb-3">{video.title}</h3>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingVideo(video)}
                                className="flex-1"
                              >
                                <Edit className="h-4 w-4 mr-1" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteVideo(video.id)}
                                className="flex-1"
                              >
                                <Trash2 className="h-4 w-4 mr-1" /> Delete
                              </Button>
                            </div>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {videos.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    No videos added yet. Click "Add Video" to get started.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Customer Management</CardTitle>
                <CardDescription>View and manage registered customers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Orders</TableHead>
                        <TableHead>Total Spent</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((u) => (
                        <TableRow key={u.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{u.name}</p>
                              <p className="text-sm text-gray-500">{u.email}</p>
                            </div>
                          </TableCell>
                          <TableCell>{u.orders}</TableCell>
                          <TableCell>₹{u.totalSpent.toLocaleString()}</TableCell>
                          <TableCell>{u.joinDate}</TableCell>
                          <TableCell>
                            <Badge className={u.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                              {u.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab - Route Configuration */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Route className="h-5 w-5" />
                      Route Configuration
                    </CardTitle>
                    <CardDescription>
                      Customize page URLs and enable/disable pages. Changes require page refresh.
                    </CardDescription>
                  </div>
                  <Button onClick={handleSaveRoutes} className="gap-2 bg-purple-600 hover:bg-purple-700">
                    <Save className="h-4 w-4" /> Save Changes
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Page</TableHead>
                        <TableHead>Default Path</TableHead>
                        <TableHead>Custom Path</TableHead>
                        <TableHead>Enabled</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {routes.map((route: any) => (
                        <TableRow key={route.id}>
                          <TableCell className="font-medium">{route.name}</TableCell>
                          <TableCell>
                            <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                              {route.path}
                            </code>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <LinkIcon className="h-4 w-4 text-gray-400" />
                              <Input
                                value={route.customPath}
                                onChange={(e) => handleRouteChange(route.id, "customPath", e.target.value)}
                                placeholder={`e.g., /my-${route.id}`}
                                className="max-w-[200px]"
                              />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Switch
                              checked={route.enabled}
                              onCheckedChange={(checked) => handleRouteChange(route.id, "enabled", checked)}
                              disabled={route.id === "home"}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Custom paths will create additional routes to the same page. 
                    The original paths will still work. Disabled pages will show a 404 error.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Admin Credentials Card */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Admin Credentials
                </CardTitle>
                <CardDescription>
                  Current admin login information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <div>
                    <Label className="text-gray-500">Email</Label>
                    <p className="font-mono bg-gray-100 px-3 py-2 rounded mt-1">admin@gmail.com</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Password</Label>
                    <p className="font-mono bg-gray-100 px-3 py-2 rounded mt-1">••••••••</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-purple-900 text-purple-200 py-4">
        <div className="container mx-auto px-4 text-center text-sm">
          © 2026 MLS FOOD PRODUCT - Admin Panel
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;
