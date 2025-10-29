import Link from "next/link";
import { getservie } from "../controller/service_controller";

export default async function Service() {
    const services = await getservie();
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            {/* Hero Section */}
            <section className="px-6 py-20 md:py-32 bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Our Services
                    </h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                        Comprehensive solutions designed to meet your business needs
                    </p>
                </div>
            </section>

            {/* Services Section */}
            <section className="px-6 py-20">
                <div className="max-w-7xl mx-auto">
                    {services && services.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service: any) => {
                                // Parse features - it might be JSON string or comma-separated
                                let features: string[] = [];
                                if (service.features) {
                                    try {
                                        // Try to parse as JSON array first
                                        const parsed = JSON.parse(service.features);
                                        features = Array.isArray(parsed) ? parsed : [service.features];
                                    } catch {
                                        // If not JSON, treat as comma-separated string or single value
                                        features = service.features.split(',').map((f: string) => f.trim()).filter(Boolean);
                                    }
                                }

                                return (
                                    <div
                                        key={service.id?.toString()}
                                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700"
                                    >
                                        <div className="text-5xl mb-4">{service.icon || "🔧"}</div>
                                        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                                            {service.title || "Service"}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                                            {service.description || ""}
                                        </p>
                                        {features.length > 0 && (
                                            <ul className="space-y-2">
                                                {features.map((feature, idx) => (
                                                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-400">
                                                        <span className="text-green-500 mr-2">✓</span>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-600 dark:text-gray-400 text-lg">
                                No services available at the moment.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-6 py-20 bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Ready to Work Together?
                    </h2>
                    <p className="text-xl text-blue-100">
                        Let's discuss how we can help your business succeed
                    </p>
                    <Link
                        href="/contact-us"
                        className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
                    >
                        Get In Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}

