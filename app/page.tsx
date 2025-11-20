"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=60&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "85vh",
        }}
      >
        <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-sm"></div>

        <div className="relative z-10 container mx-auto px-6 py-16">
          <h1
            className="text-5xl md:text-7xl font-extrabold drop-shadow-lg"
            data-aos="fade-up"
          >
            Style Meets Nature
          </h1>

          <p
            className="mt-6 text-lg md:text-xl max-w-2xl mx-auto opacity-90"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            Fashion for every soul. Refreshment for every body.
          </p>

          <Link
            href="/catalog"
            className="inline-block mt-8 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition transform hover:scale-105"
            style={{ backgroundColor: "#FF7A00", color: "white" }}
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-blue-900 mb-12">
            Why Choose Mizzaminu?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard
              title="Unisex Fashion"
              text="Stylish, modern, and inclusive fashion for all genders."
              delay="0"
            />
            <FeatureCard
              title="Organic Drinks"
              text="Healthy, refreshing beverages crafted from nature."
              delay="150"
            />
            <FeatureCard
              title="Fast Delivery"
              text="Get your orders delivered quickly and safely."
              delay="300"
            />
          </div>
        </div>
      </section>

      {/* PARALLAX / LIFESTYLE SECTION */}
      <section
        className="relative text-center text-white py-24"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556911220-e15b29be8c8a?auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
        data-aos="fade-up"
      >
        <div className="absolute inset-0 bg-blue-900/70"></div>

        <div className="relative z-10 container mx-auto px-6">
          <h2 className="text-4xl font-extrabold mb-4 drop-shadow-lg">
            Join the Mizzaminu Lifestyle
          </h2>
          <p className="text-lg opacity-90 mb-6">
            Where comfort, style, and wellness meet in perfect harmony.
          </p>
          <Link
            href="/about"
            className="border border-white px-6 py-3 rounded-full text-lg font-medium hover:bg-white hover:text-blue-900 transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 text-center bg-blue-50">
        <div className="container mx-auto px-6" data-aos="zoom-in">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-700">
            Be the first to hear about new arrivals and exclusive offers.
          </p>

          <form
            className="flex justify-center mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              (e.target as HTMLFormElement).reset();
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="p-3 w-1/2 rounded-l-lg border border-blue-300 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              className="px-6 rounded-r-lg font-semibold"
              style={{ backgroundColor: "#FF7A00", color: "white" }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function FeatureCard({
  title,
  text,
  delay,
}: {
  title: string;
  text: string;
  delay?: string;
}) {
  return (
    <div
      className="p-6 bg-white shadow-lg rounded-xl border hover:shadow-xl transition"
      data-aos="zoom-in"
      data-aos-delay={delay}
    >
      <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}
