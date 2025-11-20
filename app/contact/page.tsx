"use client";

export default function ContactPage() {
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

        <div className="relative z-10 px-6 py-24 max-w-3xl mx-auto" data-aos="fade-up">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Contact Us
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            We’d love to hear from you!
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="py-16 bg-[#ffffff]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto" data-aos="fade-up">
            <form
              className="bg-[#ffffff] rounded-2xl shadow-xl p-8 border border-gray-200"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Message sent!");
                (e.target as HTMLFormElement).reset();
              }}
            >
              <h4 className="text-[#ff8c00] font-bold text-center text-lg tracking-wide mb-6">
                Send a Message
              </h4>

              <label className="block text-gray-700 font-medium mb-1">Name</label>
              <input className="w-full mb-5 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff8c00] outline-none transition" required />

              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input type="email" className="w-full mb-5 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff8c00] outline-none transition" required />

              <label className="block text-gray-700 font-medium mb-1">Message</label>
              <textarea className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff8c00] outline-none transition" rows={5} required />

              <button className="w-full py-3 rounded-lg bg-[#ff8c00] text-black font-semibold hover:bg-orange-600 transition shadow-md">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
