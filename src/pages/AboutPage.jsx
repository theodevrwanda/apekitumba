import React from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

function AboutPage() {
    return (
        <div className="pt-16">
            <PageHeader
                title="About Apeki Tumba TSS"
                subtitle="TVET Excellence in Rulindo"
                image="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* History Section */}
                    <Card className="p-8 mb-8 animate-fade-in">
                        <h2 className="text-3xl font-bold text-blue-800 mb-4">Our History</h2>
                        <p className="text-gray-700 leading-relaxed text-lg mb-4">
                            Apeki Tumba Technical Secondary School (TSS) was established to provide quality Technical and
                            Vocational Education and Training (TVET) to students in Rulindo and surrounding areas. Since our
                            founding, we have been committed to equipping young people with practical skills and technical
                            knowledge needed for successful careers in today's workforce.
                        </p>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            As a TVET institution, we focus on hands-on training in four key areas: Software Development,
                            Accounting, Building & Construction, and Computer System & Architecture. Our programs are designed
                            to meet industry standards and prepare students for immediate employment or further education.
                        </p>
                    </Card>

                    {/* Mission & Vision */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-2xl">
                            <div className="text-4xl mb-4">🎯</div>
                            <h2 className="text-2xl font-bold text-blue-800 mb-4">Our Mission</h2>
                            <p className="text-gray-700 leading-relaxed">
                                To provide high-quality Technical and Vocational Education and Training that empowers students
                                with practical skills, technical knowledge, and professional competencies needed to excel in
                                their chosen careers and contribute to Rwanda's economic development.
                            </p>
                        </Card>

                        <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-2xl">
                            <div className="text-4xl mb-4">👁️</div>
                            <h2 className="text-2xl font-bold text-blue-800 mb-4">Our Vision</h2>
                            <p className="text-gray-700 leading-relaxed">
                                To be a leading TVET institution in Rwanda, recognized for producing skilled, competent, and
                                innovative graduates who drive technological advancement and economic growth in their communities
                                and beyond.
                            </p>
                        </Card>
                    </div>

                    {/* Headteacher's Message */}
                    <Card className="p-8 mb-12">
                        <h2 className="text-3xl font-bold text-blue-800 mb-6">Headteacher's Message</h2>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div
                                className="w-full md:w-64 h-64 rounded-lg flex-shrink-0 bg-cover bg-center shadow-lg"
                                style={{ backgroundImage: "url(https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop)" }}
                            ></div>
                            <div>
                                <p className="text-gray-700 leading-relaxed text-lg mb-4">
                                    Welcome to Apeki Tumba Technical Secondary School. As a TVET institution, we are dedicated to
                                    providing practical, industry-relevant training that prepares our students for successful careers
                                    in technology, construction, and business.
                                </p>
                                <p className="text-gray-700 leading-relaxed text-lg mb-4">
                                    Our four specialized programs - Software Development, Accounting, Building & Construction, and
                                    Computer System & Architecture - are designed to meet the demands of Rwanda's growing economy.
                                    We combine theoretical knowledge with extensive hands-on training, ensuring our graduates are
                                    job-ready from day one.
                                </p>
                                <p className="text-gray-700 leading-relaxed text-lg mb-4">
                                    Through partnerships with local businesses and industry leaders, we provide our students with
                                    real-world experience through internships and practical projects. Our commitment is to produce
                                    skilled professionals who will drive innovation and development in their fields.
                                </p>
                                <p className="font-bold text-blue-800 text-lg">- Mr. Jean Baptiste Uwimana</p>
                                <p className="text-gray-600">Headteacher, Apeki Tumba TSS</p>
                            </div>
                        </div>
                    </Card>

                    {/* TVET Core Values */}
                    <Card className="p-8">
                        <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Our TVET Core Values</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { icon: "🛠️", title: "Practical Excellence", desc: "Hands-on training with industry-standard equipment" },
                                { icon: "🤝", title: "Industry Partnership", desc: "Strong connections with employers and businesses" },
                                { icon: "💡", title: "Innovation", desc: "Encouraging creative problem-solving and new ideas" },
                                { icon: "📈", title: "Competency-Based", desc: "Focus on measurable skills and abilities" },
                                { icon: "🌍", title: "Community Impact", desc: "Contributing to local economic development" },
                                { icon: "🎓", title: "Lifelong Learning", desc: "Preparing students for continuous skill development" },
                            ].map((value, index) => (
                                <div
                                    key={index}
                                    className="text-center p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-300"
                                >
                                    <div className="text-4xl mb-3">{value.icon}</div>
                                    <h3 className="font-bold text-lg text-blue-800 mb-2">{value.title}</h3>
                                    <p className="text-gray-600 text-sm">{value.desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* TVET Programs Summary */}
                    <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white p-12 rounded-2xl">
                        <h2 className="text-3xl font-bold mb-6 text-center">Our TVET Programs</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { icon: "💻", title: "Software Development", desc: "Programming & Web Development" },
                                { icon: "📊", title: "Accounting", desc: "Financial Management & Bookkeeping" },
                                { icon: "🏗️", title: "Building & Construction", desc: "Construction & Project Management" },
                                { icon: "🖥️", title: "Computer System & Architecture", desc: "Hardware & Networking" },
                            ].map((program, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-5xl mb-3">{program.icon}</div>
                                    <h3 className="font-bold text-lg mb-2">{program.title}</h3>
                                    <p className="text-blue-100 text-sm">{program.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutPage;
