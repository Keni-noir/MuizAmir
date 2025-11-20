"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingCartIcon } from "lucide-react";
import { useCartStore } from "@/store/cart-store";

export default function Navbar() {
  const [shrink, setShrink] = useState(false);
  const [open, setOpen] = useState(false);
  const { items } = useCartStore();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const pathname = usePathname(); // get current route

  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // helper to determine active link
  const isActive = (href: string) =>
    pathname === href ? "text-[#ff8c00]" : "hover:text-[#ff8c00]";

  return (
    <header
      id="navbar"
      className={`fixed top-0 w-full z-40 transition-all duration-300 
      ${shrink ? "bg-[#0a1a2f]/95 shadow-lg py-2" : "bg-[#0a1a2f] py-4"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link
            href="/"
            className="text-[#ff8c00] tracking-wide font-bold text-2xl hover:opacity-90 transition"
          >
            MuizAmir
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center font-medium">
            <Link className={`${isActive("/")} transition`} href="/">
              Home
            </Link>
            <Link className={`${isActive("/about")} transition`} href="/about">
              About
            </Link>
            <Link className={`${isActive("/catalog")} transition`} href="/catalog">
              Catalog
            </Link>
            <Link className={`${isActive("/contact")} transition`} href="/contact">
              Contact
            </Link>

            {/* Cart */}
            <Link href="/checkout" className="relative hover:text-[#ff8c00] transition">
              <ShoppingCartIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center 
                rounded-full bg-[#ff8c00] text-black text-xs font-bold shadow">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-4">
            <Link href="/checkout" className="relative">
              <ShoppingCartIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center 
                rounded-full bg-[#ff8c00] text-black text-xs font-bold shadow">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-3 flex flex-col gap-3 pb-4 text-white font-medium">
            <Link className={`${isActive("/")} transition`} href="/">Home</Link>
            <Link className={`${isActive("/about")} transition`} href="/about">About</Link>
            <Link className={`${isActive("/catalog")} transition`} href="/catalog">Catalog</Link>
            <Link className={`${isActive("/contact")} transition`} href="/contact">Contact</Link>
          </div>
        )}
      </div>
    </header>
  );
}
