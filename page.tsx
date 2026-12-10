"use client";

import { useState, useEffect, useMemo } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
  limit,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Product, ProductFilters, DEFAULT_FILTERS } from "@/types";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import { Search, SlidersHorizontal } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const q = query(
          collection(db, "products"),
          where("isActive", "==", true),
          orderBy("createdAt", "desc"),
          limit(50)
        );
        const snap = await getDocs(q);
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Product));
        setProducts(data.length > 0 ? data : getDemoProducts());
      } catch (err) {
        console.error("Error loading products:", err);
        setProducts(getDemoProducts());
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.description.toLowerCase().includes(s) ||
          p.tags.some((t) => t.toLowerCase().includes(s))
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter((p) =>
        filters.categories.includes(p.type) || filters.categories.includes(p.category)
      );
    }

    result = result.filter(
      (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating);
    }

    if (filters.license !== "all") {
      result = result.filter((p) => p.license === filters.license);
    }

    if (filters.level !== "all") {
      result = result.filter((p) => p.level === filters.level);
    }

    if (filters.language !== "all") {
      result = result.filter((p) => p.language === filters.language);
    }

    if (filters.deliveryMethod !== "all") {
      result = result.filter((p) => p.deliveryMethod === filters.deliveryMethod);
    }

    if (filters.onSaleOnly) {
      result = result.filter(
        (p) => p.originalPrice && p.originalPrice > p.price
      );
    }

    switch (filters.sortBy) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "sales":
        result.sort((a, b) => b.salesCount - a.salesCount);
        break;
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        result.sort((a, b) => b.createdAt - a.createdAt);
    }

    return result;
  }, [products, filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="mb-8 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 px-6 py-10 text-white sm:px-10">
        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
          مرحباً بك في Codocs
        </h1>
        <p className="mb-6 max-w-2xl text-indigo-100">
          أكبر سوق للمنتجات الرقمية التعليمية والبرمجية في المنطقة. مذكرات،
          أكواد، قوالب مواقع، وحصص مباشرة — كل شيء في مكان واحد.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" size="lg">
            تصفح المنتجات
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10"
          >
            كن بائعاً
          </Button>
        </div>
      </section>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="lg:hidden">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            الفلاتر ({filteredProducts.length} منتج)
          </Button>
        </div>

        <div
          className={`${
            showMobileFilters ? "block" : "hidden"
          } lg:block lg:sticky lg:top-20 lg:self-start`}
        >
          <FilterSidebar filters={filters} onChange={setFilters} />
        </div>

        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              المنتجات ({filteredProducts.length})
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-2xl bg-gray-200"
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">
              <Search className="mx-auto mb-4 h-12 w-12 text-gray-300" />
              <p className="text-gray-500">لا توجد منتجات مطابقة للفلاتر</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => setFilters(DEFAULT_FILTERS)}
              >
                إعادة تعيين الفلاتر
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getDemoProducts(): Product[] {
  return [
    {
      id: "demo1",
      sellerId: "s1",
      sellerName: "أحمد محمد",
      title: "مذكرة فيزياء ثانوية عامة - الفصل الأول",
      description: "ملخص شامل لمنهج الفيزياء مع أمثلة محلولة ورسومات توضيحية.",
      shortDescription: "ملخص شامل لمنهج الفيزياء مع أمثلة محلولة",
      type: "notes",
      category: "notes",
      tags: ["فيزياء", "ثانوية عامة", "ملخص"],
      price: 45,
      originalPrice: 70,
      currency: "EGP",
      images: [],
      thumbnail:
        "https://images.unsplash.com/photo-1636466492539-b0d6d4d1c0a5?w=400&h=300&fit=crop",
      license: "none",
      level: "high_school",
      language: "ar",
      deliveryMethod: "instant_download",
      rating: 4.8,
      reviewCount: 124,
      salesCount: 340,
      isActive: true,
      isFeatured: true,
      createdAt: Date.now() - 1000000,
      updatedAt: Date.now(),
    },
    {
      id: "demo2",
      sellerId: "s2",
      sellerName: "سارة علي",
      title: "قالب موقع شخصي احترافي - React + Tailwind",
      description: "قالب جاهز لموقع شخصي أو بورتفوليو مع دعم كامل للـ RTL.",
      shortDescription: "قالب React + Tailwind جاهز للتشغيل",
      type: "website_template",
      category: "website_template",
      tags: ["react", "tailwind", "portfolio"],
      price: 250,
      currency: "EGP",
      images: [],
      thumbnail:
        "https://images.unsplash.com/photo-1467232004584-a241c7c7aa7f?w=400&h=300&fit=crop",
      license: "commercial",
      level: "professional",
      language: "mixed",
      deliveryMethod: "instant_download",
      rating: 4.9,
      reviewCount: 56,
      salesCount: 89,
      isActive: true,
      isFeatured: false,
      createdAt: Date.now() - 2000000,
      updatedAt: Date.now(),
    },
    {
      id: "demo3",
      sellerId: "s3",
      sellerName: "محمود حسن",
      title: "دورة أساسيات البرمجة بلغة Python",
      description: "دورة مسجلة من 12 ساعة تغطي الأساسيات حتى المشاريع العملية.",
      shortDescription: "12 ساعة من الشرح العملي",
      type: "full_course",
      category: "full_course",
      tags: ["python", "برمجة", "مبتدئ"],
      price: 180,
      currency: "EGP",
      images: [],
      thumbnail:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop",
      license: "personal",
      level: "university",
      language: "ar",
      deliveryMethod: "private_link",
      rating: 4.7,
      reviewCount: 210,
      salesCount: 520,
      isActive: true,
      isFeatured: true,
      createdAt: Date.now() - 3000000,
      updatedAt: Date.now(),
    },
    {
      id: "demo4",
      sellerId: "s1",
      sellerName: "أحمد محمد",
      title: "سكربت إدارة طلبات واتساب - Node.js",
      description: "سكربت جاهز لإدارة الطلبات عبر واتساب بيزنس API.",
      shortDescription: "أتمتة الطلبات عبر واتساب",
      type: "code_script",
      category: "code_script",
      tags: ["nodejs", "whatsapp", "api"],
      price: 320,
      currency: "EGP",
      images: [],
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
      license: "unlimited",
      level: "professional",
      language: "en",
      deliveryMethod: "instant_download",
      rating: 4.6,
      reviewCount: 34,
      salesCount: 67,
      isActive: true,
      isFeatured: false,
      createdAt: Date.now() - 4000000,
      updatedAt: Date.now(),
    },
    {
      id: "demo5",
      sellerId: "s4",
      sellerName: "نور الدين",
      title: "ملخص رياضيات ثالثة ثانوي - جبر + تفاضل",
      description: "ملخص مركز مع أهم القوانين والتمارين المحلولة.",
      shortDescription: "ملخص مركز لأهم القوانين",
      type: "summary_pdf",
      category: "summary_pdf",
      tags: ["رياضيات", "ثانوية عامة"],
      price: 35,
      originalPrice: 50,
      currency: "EGP",
      images: [],
      thumbnail:
        "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400&h=300&fit=crop",
      license: "none",
      level: "high_school",
      language: "ar",
      deliveryMethod: "instant_download",
      rating: 4.5,
      reviewCount: 98,
      salesCount: 410,
      isActive: true,
      isFeatured: false,
      createdAt: Date.now() - 5000000,
      updatedAt: Date.now(),
    },
    {
      id: "demo6",
      sellerId: "s2",
      sellerName: "سارة علي",
      title: "UI Kit كامل لتطبيق موبايل - Figma",
      description: "أكثر من 80 شاشة جاهزة مع مكونات قابلة للتعديل.",
      shortDescription: "80+ شاشة Figma جاهزة",
      type: "ui",
      category: "ui",
      tags: ["figma", "ui", "mobile"],
      price: 190,
      currency: "EGP",
      images: [],
      thumbnail:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
      license: "commercial",
      level: "professional",
      language: "en",
      deliveryMethod: "instant_download",
      rating: 4.9,
      reviewCount: 45,
      salesCount: 112,
      isActive: true,
      isFeatured: true,
      createdAt: Date.now() - 6000000,
      updatedAt: Date.now(),
    },
  ];
}
