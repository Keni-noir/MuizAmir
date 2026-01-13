// components/Footer.tsx
"use client";
import { Instagram, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a1a2f] text-white py-12">
      <div className="container mx-auto px-6 md:px-0 grid md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* CONTACT INFO */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#ff8c00] mb-2">Contact Us</h3>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <Phone className="h-5 w-5 text-[#ff8c00]" />
            <a href="tel:+2349012345678" className="hover:text-[#ff8c00] transition">
              +234 703 089 6102
            </a>
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <Mail className="h-5 w-5 text-[#ff8c00]" />
            <a href="mailto:muizamir00@gmail.com" className="hover:text-[#ff8c00] transition">
              muizamir00@gmail.com
            </a>
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <MapPin className="h-5 w-5 text-[#ff8c00]" />
            27 Mami 1 Lungi Barracks, Maitaima, Abuja.
          </p>
        </div>

        {/* SOCIAL LINKS */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#ff8c00] mb-2">Follow Us</h3>
          <div className="flex justify-center md:justify-start gap-6">
            <Link
              href="https://wa.me/2349073398561"
              target="_blank"
              className="flex items-center gap-1 hover:text-[#ff8c00] transition"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </Link>
            <Link
              href="https://instagram.com/muizamir_17?igsh=a3Z5Z3JrbDR6cWxu"
              target="_blank"
              className="flex items-center gap-1 hover:text-[#ff8c00] transition"
            >
              <Instagram className="h-5 w-5" />
              Instagram
            </Link>
          </div>
        </div>

        {/* BRAND / INFO */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#ff8c00] mb-2">MuizAmir</h3>
          <p className="text-gray-300 max-w-xs mx-auto md:mx-0">
            Stylish fashion meets refreshing lifestyle. Explore our collections and enjoy premium quality.
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} MuizAmir. All rights reserved.
      </div>
    </footer>
  );
}
