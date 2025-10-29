'use client'

import { useState } from 'react';
import { postcontactinfo } from '../controller/contact_controller';

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: null, message: '' });

        try {
            const result = await postcontactinfo(
                formData.name,
                formData.email,
                formData.phone,
                formData.message
            );

            if (result) {
                setSubmitStatus({
                    type: 'success',
                    message: 'Thank you for your message! We will get back to you soon.'
                });
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    message: ''
                });
            }
        } catch (error) {
            setSubmitStatus({
                type: 'error',
                message: 'Something went wrong. Please try again later.'
            });
            console.error('Error submitting form:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            {/* Hero Section */}
            <section className="px-6 py-20 md:py-32 bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        Contact Us
                    </h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                        Get in touch with us. We'd love to hear from you and discuss how we can help your business.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="px-6 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                                Send us a Message
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={6}
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors resize-none"
                                        placeholder="Tell us about your project..."
                                    ></textarea>
                                </div>
                                {submitStatus.message && (
                                    <div className={`p-4 rounded-lg ${submitStatus.type === 'success'
                                        ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800'
                                        : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800'
                                        }`}>
                                        {submitStatus.message}
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-8">
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                                    Get in Touch
                                </h2>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <div className="text-3xl mr-4">📍</div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Address</h3>
                                            <p className="text-gray-600 dark:text-gray-300">
                                                1234 Innovation Avenue<br />
                                                Suite 100<br />
                                                San Francisco, CA 94107
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="text-3xl mr-4">📧</div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
                                            <a href="mailto:info@company.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                                                info@company.com
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="text-3xl mr-4">📞</div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
                                            <a href="tel:+15551234567" className="text-blue-600 dark:text-blue-400 hover:underline">
                                                +1 (555) 123-4567
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="text-3xl mr-4">🕒</div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Office Hours</h3>
                                            <p className="text-gray-600 dark:text-gray-300">
                                                Monday - Friday: 9:00 AM - 6:00 PM<br />
                                                Saturday: 10:00 AM - 4:00 PM<br />
                                                Sunday: Closed
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
                                <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
                                <div className="flex gap-4">
                                    {[
                                        { name: "Facebook", icon: "📘" },
                                        { name: "Twitter", icon: "🐦" },
                                        { name: "LinkedIn", icon: "💼" },
                                        { name: "Instagram", icon: "📷" }
                                    ].map((social, index) => (
                                        <button
                                            key={index}
                                            className="w-12 h-12 bg-white/20 rounded-full hover:bg-white/30 transition-colors duration-300 flex items-center justify-center text-2xl backdrop-blur-sm"
                                            aria-label={social.name}
                                        >
                                            {social.icon}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

