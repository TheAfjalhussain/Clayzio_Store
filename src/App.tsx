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


// import React, { useEffect, useState } from "react";
// import logo from "./assets/clayzio-logo.png";
// import {
//   ArrowRight,
//   Bell,
//   Check,
//   Instagram,
//   Linkedin,
//   Mail,
//   Twitter,
//   Sparkles,
//   Facebook,
// } from "lucide-react";

// const LAUNCH_DATE = new Date("2026-08-19T23:59:59").getTime();

// const App = () => {
//   const calculateTimeLeft = () => {
//     const difference = LAUNCH_DATE - new Date().getTime();

//     if (difference <= 0) {
//       return {
//         days: "00",
//         hours: "00",
//         minutes: "00",
//         seconds: "00",
//       };
//     }

//     return {
//       days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
//         2,
//         "0"
//       ),
//       hours: String(
//         Math.floor((difference / (1000 * 60 * 60)) % 24)
//       ).padStart(2, "0"),
//       minutes: String(
//         Math.floor((difference / (1000 * 60)) % 60)
//       ).padStart(2, "0"),
//       seconds: String(
//         Math.floor((difference / 1000) % 60)
//       ).padStart(2, "0"),
//     };
//   };

//   const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
//   const [email, setEmail] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email.trim()) return;

//     setSubmitted(true);
//     setEmail("");
//   };

//   const timeBlocks = [
//     { value: timeLeft.days, label: "Days" },
//     { value: timeLeft.hours, label: "Hours" },
//     { value: timeLeft.minutes, label: "Minutes" },
//     { value: timeLeft.seconds, label: "Seconds" },
//   ];

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
//       {/* Background */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-1/2 top-[-300px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />

//         <div className="absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />

//         <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-fuchsia-600/10 blur-[130px]" />

//         <div
//           className="absolute inset-0 opacity-[0.035]"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
//             backgroundSize: "60px 60px",
//           }}
//         />
//       </div>

//       {/* Navigation */}
//       <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-8">
//         {/* Logo */}
//         <a href={"logo"} className="group flex items-center gap-3">

//           <span className="text-xl font-bold tracking-tight">
//             Clayzio
//           </span>
//         </a>

//         <a
//           href="/"
//           className="hidden rounded-full border border-white/10 bg-white/[0.05] px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:bg-white/10 sm:block"
//         >
//           Stay Updated
//         </a>
//       </nav>

//       {/* Main */}
//       <section className="relative z-10 mx-auto flex min-h-[calc(100vh-100px)] max-w-6xl flex-col items-center justify-center px-6 pb-16 pt-10 text-center lg:px-8">
//         {/* Badge */}
//         <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-4 py-2 text-sm text-violet-200 backdrop-blur-xl">
//           <span className="relative flex h-2 w-2">
//             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
//             <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
//           </span>

//           Coming Soon...
//         </div>

//         {/* Heading */}
//         <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[88px]">
//           We’re building
//           <br />

//           <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
//             something remarkable.
//           </span>
//         </h1>

//         {/* Description */}
//         <p className="mt-7 max-w-2xl text-base leading-7 text-white/50 sm:text-lg">
//           A new experience is taking shape behind the scenes.
//           We’re working on something designed to make a real
//           difference. Stay close — the launch is almost here.
//         </p>

//         {/* Countdown */}
//         <div className="mt-12 flex w-full max-w-2xl justify-center gap-2 sm:gap-4">
//           {timeBlocks.map((item, index) => (
//             <React.Fragment key={item.label}>
//               <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-5 shadow-2xl backdrop-blur-xl sm:px-6 sm:py-6">
//                 <div className="text-2xl font-semibold tracking-tight sm:text-4xl">
//                   {item.value}
//                 </div>

//                 <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/35 sm:text-xs">
//                   {item.label}
//                 </div>
//               </div>

//               {index < timeBlocks.length - 1 && (
//                 <div className="flex items-center text-xl text-white/20 sm:text-2xl">
//                   :
//                 </div>
//               )}
//             </React.Fragment>
//           ))}
//         </div>


//         {/* Social */}
//         <div className="mt-14 flex items-center gap-3">
//           <a
//             href="https://facebook.com/clayzio"
//             aria-label="Facebook"
//             className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
//           >
//             <Facebook className="h-4 w-4" />
//           </a>

//           <a
//             href="https://instagram.com/clayziohome"
//             aria-label="Instagram"
//             className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
//           >
//             <Instagram className="h-4 w-4" />
//           </a>

//           <a
//             href="https://linkedin.com/company/clayzio"
//             aria-label="LinkedIn"
//             className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
//           >
//             <Linkedin className="h-4 w-4" />
//           </a>
//         </div>

//         {/* Bottom text */}
//         <div className="mt-10 flex items-center gap-2 text-xs text-white/20">
//           <Bell className="h-3.5 w-3.5" />
//           Be the first to experience what's next.
//         </div>
//       </section>

//       {/* Decorative elements */}
//       <div className="pointer-events-none absolute left-[10%] top-[25%] h-1 w-1 animate-pulse rounded-full bg-violet-300 shadow-[0_0_30px_10px_rgba(167,139,250,0.3)]" />

//       <div className="pointer-events-none absolute right-[15%] top-[35%] h-1 w-1 animate-pulse rounded-full bg-fuchsia-300 shadow-[0_0_30px_10px_rgba(232,121,249,0.25)]" />

//       <div className="pointer-events-none absolute bottom-[15%] left-[25%] h-1 w-1 animate-pulse rounded-full bg-blue-300 shadow-[0_0_30px_10px_rgba(96,165,250,0.25)]" />
//     </main>
//   );
// };

// export default App;



import React, { useEffect, useState } from "react";
import logo from "./assets/clayzio-logo.png";
import {
  ArrowRight,
  Bell,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Sparkles,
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
      days: String(
        Math.floor(difference / (1000 * 60 * 60 * 24))
      ).padStart(2, "0"),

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
    {
      value: timeLeft.days,
      label: "Days",
    },
    {
      value: timeLeft.hours,
      label: "Hours",
    },
    {
      value: timeLeft.minutes,
      label: "Minutes",
    },
    {
      value: timeLeft.seconds,
      label: "Seconds",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf9f6] text-[#242321]">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Warm top glow */}
        <div className="absolute left-1/2 top-[-280px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-[#d8b49a]/20 blur-[130px]" />

        {/* Left subtle glow */}
        <div className="absolute -left-60 top-[35%] h-[500px] w-[500px] rounded-full bg-[#e8ddd2]/50 blur-[120px]" />

        {/* Right subtle glow */}
        <div className="absolute -right-60 bottom-[-100px] h-[500px] w-[500px] rounded-full bg-[#ded1c4]/40 blur-[120px]" />

        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#5b5148 1px, transparent 1px), linear-gradient(90deg, #5b5148 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* =====================================================
          CERAMIC DECORATIVE SHAPES
      ====================================================== */}

      <div className="pointer-events-none absolute -right-28 top-[20%] hidden h-80 w-80 rounded-full border border-[#b89a83]/20 lg:block" />

      <div className="pointer-events-none absolute -right-16 top-[24%] hidden h-64 w-64 rounded-full border border-[#b89a83]/10 lg:block" />

      <div className="pointer-events-none absolute -left-20 bottom-[8%] hidden h-64 w-64 rounded-full border border-[#b89a83]/15 lg:block" />

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        {/* Logo */}
        <a
          href="/"
          className="group flex items-center"
          aria-label="Clayzio Home"
        >
          <img
            src={logo}
            alt="Clayzio"
            className="h-11 w-auto object-contain transition duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* B2B Badge */}
        <div className="hidden items-center gap-2 rounded-full border border-[#d8cec4] bg-white/70 px-4 py-2 text-xs font-medium tracking-wide text-[#6e6258] shadow-sm backdrop-blur-md sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a76d4e]" />
          B2B CERAMIC SUPPLY
        </div>

        {/* CTA */}
        <a
          href="#notify"
          className="group flex items-center gap-2 rounded-full border border-[#292622] bg-[#292622] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#403a34]"
        >
          Get Updates
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>
      </nav>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-6xl flex-col items-center justify-center px-6 pb-16 pt-8 text-center lg:px-8">
        {/* Eyebrow */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9c8ba] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8b624b] shadow-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b47755] opacity-50" />

            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#a76d4e]" />
          </span>

          Coming Soon
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#292723] sm:text-6xl md:text-7xl lg:text-[82px]">
          Beautiful ceramics.
          <br />

          <span className="font-serif italic font-medium text-[#9a674c]">
            Built for business.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl text-base leading-7 text-[#716b64] sm:text-lg">
          Clayzio is creating a curated ceramic supply experience for
          restaurants, cafés, hotels, retailers and hospitality businesses.
          Discover thoughtfully designed products, dependable supply and
          business-ready service.
        </p>

        {/* =================================================
            BUSINESS TAGS
        ================================================== */}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {[
            "Restaurants",
            "Cafés",
            "Hotels",
            "Retailers",
            "Hospitality",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#ddd3ca] bg-white/70 px-3.5 py-1.5 text-xs font-medium text-[#746c64] shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>

        {/* =================================================
            COUNTDOWN
        ================================================== */}

        <div className="mt-11 w-full max-w-2xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a09287]">
            <Sparkles className="h-3.5 w-3.5 text-[#a76d4e]" />
            Launching Soon
          </div>

          <div className="flex w-full justify-center gap-2 sm:gap-4">
            {timeBlocks.map((item, index) => (
              <React.Fragment key={item.label}>
                <div className="group min-w-0 flex-1 rounded-2xl border border-[#ded7d0] bg-white/80 px-3 py-5 shadow-[0_10px_35px_rgba(65,52,42,0.06)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#c8b09e] hover:shadow-[0_16px_40px_rgba(65,52,42,0.1)] sm:px-6 sm:py-6">
                  <div className="font-serif text-3xl font-medium tracking-tight text-[#292723] sm:text-4xl">
                    {item.value}
                  </div>

                  <div className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a39a91] sm:text-[10px]">
                    {item.label}
                  </div>
                </div>

                {index < timeBlocks.length - 1 && (
                  <div className="flex items-center text-xl font-light text-[#c6bbb1] sm:text-2xl">
                    :
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* =================================================
            EMAIL CTA
        ================================================== */}

        <div
          id="notify"
          className="mt-11 w-full max-w-xl scroll-mt-10"
        >
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 rounded-2xl border border-[#dcd4cc] bg-white p-2 shadow-[0_15px_45px_rgba(65,52,42,0.08)] sm:flex-row"
            >
              <div className="flex flex-1 items-center px-4">
                <Mail className="mr-3 h-5 w-5 shrink-0 text-[#a89c91]" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your business email"
                  className="w-full bg-transparent py-3 text-sm text-[#292723] outline-none placeholder:text-[#aaa198]"
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#292723] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#403a34] hover:shadow-xl"
              >
                Notify Me

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#c8d8c9] bg-[#f4faf4] px-6 py-5 text-sm font-medium text-[#547057]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dcebdd]">
                <Check className="h-4 w-4" />
              </span>

              You're on the list. We'll keep you updated.
            </div>
          )}

          <p className="mt-3 text-xs text-[#a29a92]">
            Get launch updates, catalog announcements and B2B opportunities.
          </p>
        </div>

        {/* =================================================
            SOCIAL
        ================================================== */}

        <div className="mt-11 flex items-center gap-3">
          <a
            href="https://facebook.com/clayzio"
            target="_blank"
            rel="noreferrer"
            aria-label="Clayzio Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ded7d0] bg-white text-[#8e857d] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c7b09f] hover:bg-[#292723] hover:text-white"
          >
            <Facebook className="h-4 w-4" />
          </a>

          <a
            href="https://instagram.com/clayziohome"
            target="_blank"
            rel="noreferrer"
            aria-label="Clayzio Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ded7d0] bg-white text-[#8e857d] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c7b09f] hover:bg-[#292723] hover:text-white"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href="https://linkedin.com/company/clayzio"
            target="_blank"
            rel="noreferrer"
            aria-label="Clayzio LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ded7d0] bg-white text-[#8e857d] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c7b09f] hover:bg-[#292723] hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex items-center gap-2 text-[11px] text-[#aaa198]">
          <Bell className="h-3.5 w-3.5 text-[#a76d4e]" />

          Crafted for businesses that care about the details.
        </div>
      </section>

      {/* =====================================================
          FLOATING DECORATIONS
      ====================================================== */}

      <div className="pointer-events-none absolute left-[8%] top-[30%] hidden lg:block">
        <div className="h-2 w-2 rounded-full bg-[#b47755] shadow-[0_0_25px_8px_rgba(180,119,85,0.15)]" />
      </div>

      <div className="pointer-events-none absolute right-[12%] top-[40%] hidden lg:block">
        <div className="h-1.5 w-1.5 rounded-full bg-[#b47755] shadow-[0_0_25px_8px_rgba(180,119,85,0.15)]" />
      </div>

      <div className="pointer-events-none absolute bottom-[12%] left-[22%] hidden lg:block">
        <div className="h-1.5 w-1.5 rounded-full bg-[#c2a48f] shadow-[0_0_25px_8px_rgba(194,164,143,0.15)]" />
      </div>

      {/* =====================================================
          BOTTOM BRAND LINE
      ====================================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d8cec5] to-transparent" />
    </main>
  );
};

export default App;