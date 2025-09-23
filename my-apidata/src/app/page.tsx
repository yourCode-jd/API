import { cache } from "react";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import { LandingData } from "../types/landing";

export default async function Home() {

  let data: LandingData | null = null;

  try {
    const res = await fetch('http://localhost:3000/api/landing', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch data');
    data = await res.json();
  } catch (err) {
    console.error('Error fetching data:', err);
  }

  if (!data) {
    return (
      <div className="text-center py-32">
        <p className="text-red-600 text-lg">Failed to load landing page content.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white min-h-[70vh]">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {data.hero.title}
        </h1>
        <p className="text-lg md:text-xl mb-6 max-w-2xl">
          {data.hero.subtitle}
        </p>
        <button className="uppercase px-6 py-3 bg-white text-indigo-600 rounded-full font-medium shadow-md text-sm  hover:bg-gray-200 cursor-pointer">
          {data.hero.button}
        </button>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-6 max-w-6xl mx-auto text-center"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-left text-3xl font-bold mb-6">About Us</h2>
            <p className="text-left text-gray-600 max-w-3xl mx-auto mb-6">
              We build modern web experiences using the latest technologies like
              Next.js, TypeScript, and Tailwind CSS. Our goal is to create
              fast-performing, user-friendly, and scalable web applications that
              help businesses grow online.<br></br> <br></br>
              We build modern web experiences using the latest technologies like
              Next.js, TypeScript, and Tailwind CSS. Our goal is to create
              fast-performing, user-friendly, and scalable web applications that
              help businesses grow online.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <p>
                Deliver simple yet powerful web solutions tailored to your
                needs.
              </p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
              <p>
                To empower developers and businesses with cutting-edge web
                tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 ">Features</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow-xs hover:shadow-lg">
            <span className="flex items-center justify-center w-16 h-16 mx-auto bg-blue-300 rounded-full mb-5">⚡</span>
            <h3 className="text-2xl font-semibold mb-2">Fast</h3>
            <p className="text-base font-medium">Optimized with Next.js for performance.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-xs hover:shadow-lg">
            <span className="flex items-center justify-center w-16 h-16 mx-auto bg-blue-300 rounded-full mb-5">🎨</span>
            <h3 className="text-2xl font-semibold mb-2">Modern</h3>
            <p className="text-base font-medium">Styled easily with Tailwind CSS.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-xs hover:shadow-lg">
            <span className="flex items-center justify-center w-16 h-16 mx-auto bg-blue-300 rounded-full mb-5">🚀</span>
            <h3 className="text-2xl font-semibold mb-2">Deploy</h3>
            <p className="text-base font-medium">Deploy instantly with Vercel.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">
          What People Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-screen mx-auto">
          <div className="py-18 p-12 bg-white rounded-xl shadow hover:shadow-lg text-center">
            <p className="text-gray-600 mb-4 ">
              “This landing page template is super easy to use and customize!”
            </p>
            <h4 className="font-semibold">— John D.</h4>
          </div>
          <div className="py-18 p-12 bg-white rounded-xl shadow hover:shadow-lg text-center">
            <p className="text-gray-600 mb-4 ">
              “Clean design and excellent performance. Highly recommended.”
            </p>
            <h4 className="font-semibold">— Sarah L.</h4>
          </div>
          <div className="py-18 p-12 bg-white rounded-xl shadow hover:shadow-lg text-center">
            <p className="text-gray-600 mb-4 ">
              “Saved me hours of work! Perfect for quick projects.”
            </p>
            <h4 className="font-semibold">— Alex K.</h4>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="text-center py-20 bg-indigo-600 text-white"
      >
        <h2 className="text-3xl font-bold mb-6 uppercase text-white">Ready to get started?</h2>
        <button className="uppercase px-6 py-3 bg-white text-indigo-600 rounded-full font-medium shadow-md text-sm  hover:bg-gray-200 cursor-pointer">
          Join Now
        </button>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
