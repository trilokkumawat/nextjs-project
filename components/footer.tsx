import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="text-3xl">🚀</span>
                            <h3 className="text-2xl font-bold bg-clip-text bg-gradient-to-r from-white to-blue-200">
                                My Company
                            </h3>
                        </div>
                        <p className="text-gray-300 text-sm">
                            Leading provider of innovative technology solutions. We help businesses transform and grow.
                        </p>
                        <div className="flex gap-4 pt-2">
                            {[
                                { name: "Facebook", icon: "📘" },
                                { name: "Twitter", icon: "🐦" },
                                { name: "LinkedIn", icon: "💼" },
                                { name: "Instagram", icon: "📷" }
                            ].map((social, index) => (
                                <button
                                    key={index}
                                    className="w-10 h-10 bg-white/10 rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-all duration-300 flex items-center justify-center text-lg backdrop-blur-sm"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/"
                                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2"
                                >
                                    <span>→</span> Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/service"
                                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2"
                                >
                                    <span>→</span> Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about-us"
                                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2"
                                >
                                    <span>→</span> About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact-us"
                                    className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2"
                                >
                                    <span>→</span> Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Our Services</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="/service"
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                >
                                    Web Development
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/service"
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                >
                                    Mobile Apps
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/service"
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                >
                                    Cloud Solutions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/service"
                                    className="text-gray-300 hover:text-white transition-colors duration-300"
                                >
                                    Consulting
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                        <ul className="space-y-3 text-gray-300 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="text-lg">📍</span>
                                <span>1234 Innovation Avenue, Suite 100, San Francisco, CA 94107</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-lg">📧</span>
                                <a href="mailto:info@company.com" className="hover:text-white transition-colors">
                                    info@company.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-lg">📞</span>
                                <a href="tel:+15551234567" className="hover:text-white transition-colors">
                                    +1 (555) 123-4567
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                        <p>
                            © {new Date().getFullYear()} My Company. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link
                                href="/"
                                className="hover:text-white transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/"
                                className="hover:text-white transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
