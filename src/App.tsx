// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { CartProvider } from "@/contexts/CartContext";
// import { WishlistProvider } from "@/contexts/WishlistContext";
// import { AuthProvider } from "@/contexts/AuthContext";
// import Index from "./pages/Index";
// import Shop from "./pages/Shop";
// import ProductDetail from "./pages/ProductDetail";
// import Cart from "./pages/Cart";
// import Checkout from "./pages/Checkout";
// import Wishlist from "./pages/Wishlist";
// import Auth from "./pages/Auth";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Collections from "./pages/Collections";
// import Business from "./pages/Business";
// import NotFound from "./pages/NotFound";
// import AdminDashboard from "./pages/admin/AdminDashboard";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <AuthProvider>
//       <CartProvider>
//         <WishlistProvider>
//           <TooltipProvider>
//             <Toaster />
//             <Sonner />
//             <BrowserRouter>
//               <Routes>
//                 <Route path="/" element={<Index />} />
//                 <Route path="/shop" element={<Shop />} />
//                 <Route path="/product/:id" element={<ProductDetail />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/checkout" element={<Checkout />} />
//                 <Route path="/wishlist" element={<Wishlist />} />
//                 <Route path="/auth" element={<Auth />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/collections" element={<Collections />} />
//                 <Route path="/business" element={<Business />} />
//                 <Route path="/admin" element={<AdminDashboard />} />
//                 {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//                 <Route path="*" element={<NotFound />} />
//               </Routes>
//             </BrowserRouter>
//           </TooltipProvider>
//         </WishlistProvider>
//       </CartProvider>
//     </AuthProvider>
//   </QueryClientProvider>
// );

// export default App;


import React, { useEffect, useState } from "react";
import logo from "./assets/clayzio-logo.png";
import {
  ArrowRight,
  Bell,
  Check,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  Sparkles,
  Facebook,
} from "lucide-react";

const LAUNCH_DATE = new Date("2026-08-19T23:59:59").getTime();

const App = () => {
  const calculateTimeLeft = () => {
    const difference = LAUNCH_DATE - new Date().getTime();

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
        2,
        "0"
      ),
      hours: String(
        Math.floor((difference / (1000 * 60 * 60)) % 24)
      ).padStart(2, "0"),
      minutes: String(
        Math.floor((difference / (1000 * 60)) % 60)
      ).padStart(2, "0"),
      seconds: String(
        Math.floor((difference / 1000) % 60)
      ).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  const timeBlocks = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-300px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />

        <div className="absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-fuchsia-600/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-8">
        {/* Logo */}
        <a href={"logo"} className="group flex items-center gap-3">

          <span className="text-xl font-bold tracking-tight">
            Clayzio
          </span>
        </a>

        <a
          href="/"
          className="hidden rounded-full border border-white/10 bg-white/[0.05] px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:bg-white/10 sm:block"
        >
          Stay Updated
        </a>
      </nav>

      {/* Main */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-100px)] max-w-6xl flex-col items-center justify-center px-6 pb-16 pt-10 text-center lg:px-8">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-4 py-2 text-sm text-violet-200 backdrop-blur-xl">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
          </span>

          Coming Soon...
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[88px]">
          We’re building
          <br />

          <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
            something remarkable.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
          A new experience is taking shape behind the scenes.
          We’re working on something designed to make a real
          difference. Stay close — the launch is almost here.
        </p>

        {/* Countdown */}
        <div className="mt-12 flex w-full max-w-2xl justify-center gap-2 sm:gap-4">
          {timeBlocks.map((item, index) => (
            <React.Fragment key={item.label}>
              <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-5 shadow-2xl backdrop-blur-xl sm:px-6 sm:py-6">
                <div className="text-2xl font-semibold tracking-tight sm:text-4xl">
                  {item.value}
                </div>

                <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/35 sm:text-xs">
                  {item.label}
                </div>
              </div>

              {index < timeBlocks.length - 1 && (
                <div className="flex items-center text-xl text-white/20 sm:text-2xl">
                  :
                </div>
              )}
            </React.Fragment>
          ))}
        </div>


        {/* Social */}
        <div className="mt-14 flex items-center gap-3">
          <a
            href="https://facebook.com/clayzio"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <Facebook className="h-4 w-4" />
          </a>

          <a
            href="https://instagram.com/clayziohome"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href="https://linkedin.com/company/clayzio"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {/* Bottom text */}
        <div className="mt-10 flex items-center gap-2 text-xs text-white/20">
          <Bell className="h-3.5 w-3.5" />
          Be the first to experience what's next.
        </div>
      </section>

      {/* Decorative elements */}
      <div className="pointer-events-none absolute left-[10%] top-[25%] h-1 w-1 animate-pulse rounded-full bg-violet-300 shadow-[0_0_30px_10px_rgba(167,139,250,0.3)]" />

      <div className="pointer-events-none absolute right-[15%] top-[35%] h-1 w-1 animate-pulse rounded-full bg-fuchsia-300 shadow-[0_0_30px_10px_rgba(232,121,249,0.25)]" />

      <div className="pointer-events-none absolute bottom-[15%] left-[25%] h-1 w-1 animate-pulse rounded-full bg-blue-300 shadow-[0_0_30px_10px_rgba(96,165,250,0.25)]" />
    </main>
  );
};

export default App;