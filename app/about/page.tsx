"use client";
import Image from "next/image";
import AB1 from "@/public/images/AB1.jpeg";
import AB2 from "@/public/images/AB2.jpeg";

export default function AboutPage() {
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
        <div className="absolute inset-0 bg-[#0a1a2f]/70 backdrop-blur-[1px]" />

        <div
          className="relative z-10 container mx-auto px-4 py-24"
          data-aos="fade-up"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Our Story
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            Blending style, wellness, and sustainability in every product.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="py-16 bg-[#ffffff] mx-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* IMAGE — responsive and smaller on desktop */}
            <div className="flex justify-center">
              <Image
                src={AB1}
                alt="About"
                className="rounded-2xl shadow-xl border border-gray-200 w-full max-w-md md:max-w-sm object-cover"
                data-aos="fade-right"
              />
            </div>

            <div data-aos="fade-left">
              <h2 className="text-[#ff8c00] font-extrabold text-2xl tracking-wide">
                Who We Are
              </h2>

              <p className="mt-4 text-gray-700 leading-relaxed">
                Mizzaminu Ventures is a small business with a big vision — to
                combine the art of fashion with the essence of natural living.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed">
                From elegant, unisex clothing to refreshing organic beverages,
                we celebrate individuality and sustainability. Each piece and
                product reflects our commitment to quality, comfort, and the
                environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ABOUT CONTENT */}
      <section className="py-16 bg-[#f9f9f9]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div data-aos="fade-left">
              <h2 className="text-[#ff8c00] font-extrabold text-2xl tracking-wide">
                What We Offer
              </h2>

              <p className="mt-4 text-gray-700 leading-relaxed">
                We sell natural blended drinks at wholesale prices. You can call
                for your supplies for all events within Abuja.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed">
                We also deal in wholesale kiddies' wears. For men, we sell yards
                like Casmel, Shedda, and other quality fabrics for wholesale.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed">
                We sell wrappers in wholesale — for your Ashibi, you are in the
                right place.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed">
                For our clothing, we ship all over Nigeria. Just patronize, and
                it will be delivered to your doorstep.
              </p>
            </div>

            {/* SECOND IMAGE */}
            <div className="flex justify-center">
              <Image
                src={AB2}
                alt="About"
                className="rounded-2xl shadow-xl border border-gray-200 w-full max-w-md md:max-w-sm object-cover"
                data-aos="fade-right"
              />
            </div>

          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section
        className="text-center text-white py-24 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1556911220-e15b29be8c8a?auto=format&fit=crop&w=1350&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-aos="fade-up"
      >
        <div className="absolute inset-0 bg-[#0a1a2f]/70 backdrop-blur-sm" />

        <div className="relative container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#ff8c00] drop-shadow-lg">
            “True style is feeling good in what you wear and drink.”
          </h2>
        </div>
      </section>
    </>
  );
}
