import Link from "next/link";
import { getRecordsWithParams } from "@/lib/prismamethod";
import { getHome } from "./controller/home_controller";

export default async function Home() {
  const services = await getHome();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-8">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Welcome to Our
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Company</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                We provide innovative solutions and exceptional services to help your business grow and succeed in the modern marketplace.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact-us"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Get Started
                </Link>
                <Link
                  href="/service"
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-semibold border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 transition-all duration-300"
                >
                  Our Services
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border-2 border-gray-100 dark:border-gray-700 flex items-center justify-center" style={{ minHeight: '320px' }}>
                <img
                  src="https://demicon.de/hubfs/2-1.png"
                  alt="Company Illustration"
                  className="rounded-2xl w-full object-cover h-64 shadow-lg"
                  style={{ maxWidth: '350px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="px-6 py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services && services.length > 0 ? (
              services.map((service: any, index: number) => (
                <div
                  key={service.id || index}
                  className="p-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700"
                >
                  <div className="text-5xl mb-4">{service.icon || "⭐"}</div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                    {service.title || "Service"}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {service.description || "Our quality service for you"}
                  </p>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-gray-600 dark:text-gray-400">
                No services available at the moment.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100">
            Let's work together to achieve your goals
          </p>
          <Link
            href="/contact-us"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
