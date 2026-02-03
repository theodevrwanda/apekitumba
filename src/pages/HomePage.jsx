import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    Award,
    Users,
    TrendingUp,
    ChevronDown,
    Calendar,
    Sparkles
} from "../components/Icons";

function HomePage() {
    return (
        <div className="pt-16">
            {/* Hero Section with School Background Image */}
            <div
                className="relative h-screen flex items-center justify-center overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.75), rgba(30, 64, 175, 0.75)), url(https://images.unsplash.com/photo-1562774053-701939374585?w=1600&h=900&fit=crop)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                }}
            >
                <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-slide-down">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm">TVET Excellence Since 2010</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
                        Apeki Tumba TSS
                    </h1>
                    <p className="text-xl md:text-2xl mb-4 text-blue-100 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                        Technical & Vocational Education Training
                    </p>
                    <p className="text-lg md:text-xl mb-8 text-blue-200 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                        Building Skills for Tomorrow's Workforce in Rulindo, Rwanda
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                        <Link
                            to="/admissions"
                            className="group flex items-center space-x-2 bg-white text-blue-800 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            <span>Enroll Now</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/academics"
                            className="group flex items-center space-x-2 bg-blue-900/50 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-900 transform hover:scale-105 transition-all duration-300 shadow-lg border-2 border-white/50"
                        >
                            <span>Our Programs</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <ChevronDown className="w-8 h-8 text-white" />
                </div>
            </div>

            {/* TVET Programs Section */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
                            Our TVET Programs
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Hands-on technical training programs designed to prepare students for successful careers
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: "💻",
                                title: "Software Development",
                                description: "Learn programming, web development, and software engineering",
                                image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop",
                                color: "blue"
                            },
                            {
                                icon: "📊",
                                title: "Accounting",
                                description: "Master financial management, bookkeeping, and business accounting",
                                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
                                color: "green"
                            },
                            {
                                icon: "🏗️",
                                title: "Building & Construction",
                                description: "Develop skills in construction, masonry, and project management",
                                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=300&fit=crop",
                                color: "orange"
                            },
                            {
                                icon: "🖥️",
                                title: "Computer System & Architecture",
                                description: "Study computer hardware, networking, and system administration",
                                image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop",
                                color: "purple"
                            }
                        ].map((program, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                            >
                                <div
                                    className="h-48 bg-cover bg-center relative overflow-hidden"
                                    style={{ backgroundImage: `url(${program.image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                                    <div className="absolute bottom-4 left-4 text-5xl">
                                        {program.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-3 text-blue-800">{program.title}</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">{program.description}</p>
                                    <Link
                                        to="/academics"
                                        className="inline-flex items-center space-x-2 mt-4 text-blue-600 hover:text-blue-800 font-semibold group/link"
                                    >
                                        <span>Learn more</span>
                                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
                            Why Choose Apeki Tumba TSS?
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            We provide industry-focused TVET education that prepares students for real-world careers
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: BookOpen,
                                title: "Practical Training",
                                description: "Hands-on learning with modern equipment and real-world projects",
                                image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop"
                            },
                            {
                                icon: Award,
                                title: "Industry Certification",
                                description: "Nationally recognized TVET certificates and qualifications",
                                image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=400&h=300&fit=crop"
                            },
                            {
                                icon: TrendingUp,
                                title: "Career Ready",
                                description: "Job placement support and internship opportunities",
                                image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
                            }
                        ].map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div
                                        className="h-48 bg-cover bg-center relative overflow-hidden"
                                        style={{ backgroundImage: `url(${item.image})` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                                        <div className="absolute bottom-4 left-4 bg-blue-500 p-3 rounded-lg">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold mb-3 text-blue-800">{item.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-blue-800 to-blue-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: Users, number: "300+", label: "TVET Students" },
                            { icon: Users, number: "25+", label: "Skilled Instructors" },
                            { icon: Calendar, number: "4", label: "Technical Programs" },
                            { icon: Award, number: "90%", label: "Job Placement Rate" }
                        ].map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div key={index} className="transform hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-12 h-12 mx-auto mb-4" />
                                    <div className="text-5xl font-bold mb-2">{stat.number}</div>
                                    <div className="text-blue-200 text-lg">{stat.label}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Latest News Section */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-blue-800 mb-4">Latest News</h2>
                        <p className="text-gray-600 text-lg">Stay updated with our latest activities and achievements</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "New Software Development Lab Opens",
                                date: "January 15, 2026",
                                excerpt: "State-of-the-art computer lab with 40 workstations now available for Software Development students...",
                                image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
                                category: "Facilities"
                            },
                            {
                                title: "Students Win National TVET Competition",
                                date: "December 10, 2025",
                                excerpt: "Our Building & Construction students secured first place in the national TVET skills competition...",
                                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop",
                                category: "Achievements"
                            }
                        ].map((news, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                            >
                                <div
                                    className="h-56 bg-cover bg-center relative overflow-hidden"
                                    style={{ backgroundImage: `url(${news.image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
                                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                        {news.category}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="text-sm text-blue-600 mb-2 flex items-center space-x-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>{news.date}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{news.title}</h3>
                                    <p className="text-gray-600 mb-4">{news.excerpt}</p>
                                    <Link
                                        to="/news"
                                        className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center group/link"
                                    >
                                        Read more
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-2 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="py-20 px-4 relative overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.9), rgba(30, 64, 175, 0.9)), url(https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&h=600&fit=crop)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                }}
            >
                <div className="max-w-4xl mx-auto text-center text-white relative z-10">
                    <h2 className="text-4xl font-bold mb-6">Ready to Start Your TVET Journey?</h2>
                    <p className="text-xl mb-8 text-blue-100">
                        Join Apeki Tumba TSS and gain the technical skills needed for a successful career
                    </p>
                    <Link
                        to="/admissions"
                        className="group inline-flex items-center space-x-2 bg-white text-blue-800 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                        <span>Apply Now</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default HomePage;
