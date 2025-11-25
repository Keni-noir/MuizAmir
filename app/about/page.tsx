"use client";
import Image from "next/image";
import AB1 from "@/public/images/AB1.jpeg";
import AB2 from "@/public/images/AB2.jpeg";

export default function AboutPage() {
  return (
    <div className="mx-auto">

      {/* HERO */}
      <section
        className="relative flex items-center justify-center text-center text-white min-h-[60vh] md:min-h-[80vh]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=60&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0a1a2f]/70" />

        <div className="relative z-10 container mx-auto px-6 py-24">
          <h1 className="text-3xl md:text-6xl font-extrabold drop-shadow-lg">
            Our Story
          </h1>
          <p className="mt-4 text-base md:text-xl opacity-90">
            Blending style, wellness, and sustainability in every product.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT 1 */}
      <section className="py-14 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            <div className="flex justify-center">
              <Image
                src={AB1}
                alt="About"
                className="rounded-2xl shadow-lg border border-gray-200 w-full max-w-xs sm:max-w-sm md:max-w-md object-cover"
              />
            </div>

            <div>
              <h2 className="text-[#ff8c00] font-extrabold text-2xl tracking-wide">
                Who We Are
              </h2>

              <p className="mt-4 text-gray-700 leading-relaxed text-sm sm:text-base">
                Mizzaminu Ventures is a small business with a big vision — to
                combine the art of fashion with the essence of natural living.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                From elegant, unisex clothing to refreshing organic beverages,
                we celebrate individuality and sustainability. Each piece and
                product reflects our commitment to quality, comfort, and the
                environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT CONTENT 2 */}
      <section className="py-14 bg-[#f9f9f9]">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            <div>
              <h2 className="text-[#ff8c00] font-extrabold text-2xl tracking-wide">
                What We Offer
              </h2>

              <p className="mt-4 text-gray-700 leading-relaxed text-sm sm:text-base">
                We sell natural blended drinks at wholesale prices. You can call
                for your supplies for all events within Abuja.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                We also deal in wholesale kiddies' wears. For men, we sell yards
                like Casmel, Shedda, and other quality fabrics.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                We sell wrappers in wholesale — for your Asoebi, you are in the
                right place.
              </p>

              <p className="mt-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                We ship clothing nationwide. Just place your order and it will
                be delivered to your doorstep.
              </p>
            </div>

            <div className="flex justify-center">
              <Image
                src={AB2}
                alt="About"
                className="rounded-2xl shadow-lg border border-gray-200 w-full max-w-xs sm:max-w-sm md:max-w-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
  <div className="container mx-auto max-w-3xl px-6 text-center">

    <h2 className="text-[#ff8c00] font-extrabold text-2xl mb-6">
      Inside Mizzaminu Ventures
    </h2>

    <video
      src="/video/video1.mp4"
      controls
      className="w-full rounded-2xl shadow-lg border border-gray-200"
    />

  </div>
</section>


      {/* QUOTE SECTION */}
      <section
        className="text-center text-white py-20 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1556911220-e15b29be8c8a?auto=format&fit=crop&w=1350&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0a1a2f]/70" />

        <div className="relative container mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#ff8c00]">
            “True style is feeling good in what you wear and drink.”
          </h2>
        </div>
      </section>
    </div>
  );
}
