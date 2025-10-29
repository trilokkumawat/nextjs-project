import Link from "next/link";
import { getaboutus, getaboutourvalue } from "../controller/aboutus_controller";

export default async function AboutUs() {
    const aboutusourstory = await getaboutus();
    const aboutourvalue = await getaboutourvalue();
    const ourStory = aboutusourstory && Array.isArray(aboutusourstory) ? aboutusourstory[0] : null;
    console.log(ourStory);
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            {/* Hero Section */}
            <section className="px-6 py-20 md:py-32 bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        About Us
                    </h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                        Learn more about our mission, values, and the team behind our success
                    </p>
                </div>
            </section>

            {/* About Section */}
            <section className="px-6 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                        <div>
                            {ourStory ? (
                                <>
                                    {ourStory.title && (
                                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                                            {ourStory.title}
                                        </h2>
                                    )}
                                    {ourStory.description && (
                                        <div className="text-lg text-gray-600 dark:text-gray-300 whitespace-pre-line">
                                            {ourStory.description}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="text-center text-gray-600 dark:text-gray-400">
                                    No our story found
                                </div>
                            )}
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-lg">
                                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">100+</div>
                                    <div className="text-gray-600 dark:text-gray-300">Projects Completed</div>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900 rounded-lg">
                                    <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">50+</div>
                                    <div className="text-gray-600 dark:text-gray-300">Happy Clients</div>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-lg">
                                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">20+</div>
                                    <div className="text-gray-600 dark:text-gray-300">Team Members</div>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900 rounded-lg">
                                    <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">5+</div>
                                    <div className="text-gray-600 dark:text-gray-300">Years Experience</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="px-6 py-20 bg-white dark:bg-gray-800">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                        Our Values
                    </h2>
                    {aboutourvalue && Array.isArray(aboutourvalue) && aboutourvalue.length > 0 ? (
                        <div className="grid md:grid-cols-3 gap-8">
                            {aboutourvalue.map((value: any, index: number) => (
                                <div
                                    key={value.id || index}
                                    className="text-center p-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
                                >
                                    <div className="text-5xl mb-4">⭐</div>
                                    {value.title && (
                                        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                                            {value.title}
                                        </h3>
                                    )}
                                    {value.description && (
                                        <p className="text-gray-600 dark:text-gray-300">
                                            {value.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-gray-600 dark:text-gray-400 py-12">
                            No values found
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-6 py-20 bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Want to Join Our Team?
                    </h2>
                    <p className="text-xl text-blue-100">
                        We're always looking for talented individuals to join our journey
                    </p>
                    <Link
                        href="/contact-us"
                        className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
                    >
                        Contact Us
                    </Link>
                </div>
            </section>
        </div>
    );
}

