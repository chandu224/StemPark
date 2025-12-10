import productRoboticsKit from "@/assets/product-robotics-kit.jpg";
import product3dPrinter from "@/assets/product-3d-printer.jpg";
import productSolarKit from "@/assets/product-solar-kit.jpg";
import productDroneKit from "@/assets/product-drone-kit.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  tags: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Ultimate Robotics Building Kit",
    description: "Build and program 12+ different robots with this comprehensive STEM kit. Includes motors, sensors, gears, and step-by-step instructions.",
    price: 89.99,
    originalPrice: 119.99,
    image: productRoboticsKit,
    category: "Robotics",
    tags: ["bestseller", "ages 8+"],
    rating: 4.8,
    reviews: 324,
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "3D Printer - Rental (1 Hour)",
    description: "Rent our professional-grade 3D printer for your projects. Perfect for prototyping and educational prints.",
    price: 15.00,
    image: product3dPrinter,
    category: "3D Printing",
    tags: ["rental", "popular"],
    rating: 4.9,
    reviews: 156,
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "Solar Power Electronics Kit",
    description: "Learn about renewable energy with this hands-on solar kit. Build solar-powered vehicles and devices.",
    price: 49.99,
    image: productSolarKit,
    category: "Electronics",
    tags: ["eco-friendly", "ages 10+"],
    rating: 4.6,
    reviews: 89,
    inStock: true,
    featured: true,
  },
  {
    id: "4",
    name: "DIY Drone Building Kit",
    description: "Construct your own flying drone from scratch. Learn aerodynamics, electronics, and programming.",
    price: 129.99,
    originalPrice: 159.99,
    image: productDroneKit,
    category: "Drones",
    tags: ["advanced", "ages 12+"],
    rating: 4.7,
    reviews: 67,
    inStock: true,
    featured: true,
  },
  {
    id: "5",
    name: "3D Printer - Rental (5 Hours)",
    description: "Extended 3D printer rental for larger projects. Includes filament and technical support.",
    price: 65.00,
    originalPrice: 75.00,
    image: product3dPrinter,
    category: "3D Printing",
    tags: ["rental", "value pack"],
    rating: 4.9,
    reviews: 112,
    inStock: true,
  },
  {
    id: "6",
    name: "Beginner Robotics Starter Kit",
    description: "Perfect first robotics kit for young learners. Simple assembly, engaging projects.",
    price: 39.99,
    image: productRoboticsKit,
    category: "Robotics",
    tags: ["beginner", "ages 6+"],
    rating: 4.5,
    reviews: 201,
    inStock: true,
  },
];

export const categories = [
  { name: "All Products", slug: "all" },
  { name: "Robotics", slug: "robotics" },
  { name: "3D Printing", slug: "3d-printing" },
  { name: "Electronics", slug: "electronics" },
  { name: "Drones", slug: "drones" },
];
