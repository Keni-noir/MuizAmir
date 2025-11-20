"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";
import { products } from "@/data/products";

export default function CatalogPage() {
  const { items, addItem, removeItem } = useCartStore();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Shuffle helper
  const shuffleArray = (arr: typeof products) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Filtered and shuffled products
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return shuffleArray(products);
    }
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Categories for buttons (added "Material")
  const categories = ["All", "Tye & Dye", "Ankara", "Material"];

  return (
    <>
      {/* HERO */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=60&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "80vh",
        }}
      >
        <div className="absolute inset-0 bg-[#0a1a2f]/70 backdrop-blur-sm" />
        <div className="relative z-10 container mx-auto px-4 py-24">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Our Catalog
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            Explore our unisex fashion and refreshing drinks.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER BUTTONS */}
      <section className="py-8 bg-[#f9f9f9]">
        <div className="container mx-auto px-4 flex justify-center flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat
                  ? "bg-[#ff8c00] text-black"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="py-16 bg-[#ffffff]">
        <div className="container mx-auto px-4">
          <h2 className="text-[#ff8c00] font-bold text-center text-2xl tracking-wide mb-10">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredProducts.map((p, i) => {
              const cartItem = items.find((item) => item.id === String(p.id));
              const quantity = cartItem ? cartItem.quantity : 0;

              const onAddItem = () => {
                addItem({
                  id: String(p.id),
                  name: p.title,
                  price: p.price,
                  imageURL: p.img.src,
                  quantity: 1,
                });
              };

              const onRemoveItem = () => removeItem(String(p.id));

              return (
                <div
                  key={p.id}
                  className="bg-[#ffffff] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-200"
                  data-aos="zoom-in"
                  data-aos-delay={i * 100}
                >
                  <Image
                    src={p.img}
                    alt="Product Image"
                    width={400}
                    height={256}
                    className="w-full h-64 object-cover"
                  />

                  <div className="p-6">
                    <h5 className="font-bold text-lg">{p.title}</h5>
                    <p className="text-gray-600 text-sm mt-1">
                      {p.price}/yards • Elegant & timeless
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-center space-x-4 mt-5">
                      <button
                        onClick={onRemoveItem}
                        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 transition"
                      >
                        –
                      </button>

                      <span className="text-xl font-semibold">{quantity}</span>

                      <button
                        onClick={onAddItem}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-[#ff8c00] hover:bg-orange-600 text-black transition shadow"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
