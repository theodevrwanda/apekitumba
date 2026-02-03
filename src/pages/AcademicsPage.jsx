import React from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

function AcademicsPage() {
    return (
        <div className="pt-16">
            <PageHeader
                title="TVET Programs & Curriculum"
                subtitle="Technical & Vocational Education Training"
                image="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Programs Overview */}
                    <div className="mb-16 text-center">
                        <h2 className="text-4xl font-bold text-blue-800 mb-6">Our TVET Programs</h2>
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Apeki Tumba TSS offers four specialized TVET programs designed to equip students with
                            practical skills and industry-recognized certifications for successful careers.
                        </p>
                    </div>

                    {/* Programs */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {[
                            {
                                title: "Software Development",
                                icon: "💻",
                                duration: "3 Years",
                                level: "Advanced Diploma",
                                desc: "Comprehensive training in programming, web development, and software engineering",
                                subjects: [
                                    "Programming Fundamentals (Python, Java, JavaScript)",
                                    "Web Development (HTML, CSS, React, Node.js)",
                                    "Database Management (SQL, MongoDB)",
                                    "Mobile App Development",
                                    "Software Engineering Principles",
                                    "Version Control (Git)",
                                    "UI/UX Design Basics"
                                ],
                                image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
                                careers: ["Software Developer", "Web Developer", "Mobile App Developer", "Database Administrator"]
                            },
                            {
                                title: "Accounting",
                                icon: "📊",
                                duration: "3 Years",
                                level: "Advanced Diploma",
                                desc: "Professional training in financial management, bookkeeping, and business accounting",
                                subjects: [
                                    "Financial Accounting",
                                    "Management Accounting",
                                    "Taxation and Tax Planning",
                                    "Auditing Principles",
                                    "Computerized Accounting (QuickBooks, Sage)",
                                    "Business Mathematics",
                                    "Financial Reporting Standards"
                                ],
                                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
                                careers: ["Accountant", "Bookkeeper", "Tax Consultant", "Financial Analyst"]
                            },
                            {
                                title: "Building & Construction (BDC)",
                                icon: "🏗️",
                                duration: "3 Years",
                                level: "Advanced Diploma",
                                desc: "Hands-on training in construction techniques, masonry, and project management",
                                subjects: [
                                    "Construction Technology",
                                    "Building Materials and Methods",
                                    "Structural Design Basics",
                                    "Masonry and Carpentry",
                                    "Construction Project Management",
                                    "Building Codes and Safety",
                                    "Quantity Surveying",
                                    "AutoCAD for Construction"
                                ],
                                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop",
                                careers: ["Construction Supervisor", "Site Manager", "Quantity Surveyor", "Building Inspector"]
                            },
                            {
                                title: "Computer System & Architecture (CSA)",
                                icon: "🖥️",
                                duration: "3 Years",
                                level: "Advanced Diploma",
                                desc: "In-depth study of computer hardware, networking, and system administration",
                                subjects: [
                                    "Computer Hardware and Architecture",
                                    "Operating Systems (Windows, Linux)",
                                    "Network Administration",
                                    "Server Management",
                                    "Cybersecurity Fundamentals",
                                    "Cloud Computing Basics",
                                    "Hardware Troubleshooting and Repair",
                                    "IT Support and Help Desk"
                                ],
                                image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&h=400&fit=crop",
                                careers: ["Network Administrator", "System Administrator", "IT Support Specialist", "Hardware Technician"]
                            }
                        ].map((program, index) => (
                            <Card key={index} className="overflow-hidden hover:shadow-2xl">
                                <div
                                    className="h-56 bg-cover bg-center relative"
                                    style={{ backgroundImage: `url(${program.image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent"></div>
                                    <div className="absolute bottom-4 left-4">
                                        <div className="text-6xl mb-2">{program.icon}</div>
                                        <h3 className="text-3xl font-bold text-white">{program.title}</h3>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                                            {program.level}
                                        </span>
                                        <span className="text-gray-600 font-medium">⏱️ {program.duration}</span>
                                    </div>
                                    <p className="text-gray-700 mb-4 leading-relaxed">{program.desc}</p>

                                    <h4 className="font-bold text-lg text-blue-800 mb-3">Core Subjects:</h4>
                                    <ul className="space-y-2 mb-4">
                                        {program.subjects.map((subject, idx) => (
                                            <li key={idx} className="text-sm text-gray-600 flex items-start">
                                                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                                                <span>{subject}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <h4 className="font-bold text-lg text-blue-800 mb-2">Career Opportunities:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {program.careers.map((career, idx) => (
                                            <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                                                {career}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Teaching Approach */}
                    <Card className="p-8 mb-12 bg-gradient-to-br from-blue-50 to-white">
                        <h2 className="text-3xl font-bold text-blue-800 mb-6">Our TVET Teaching Approach</h2>
                        <p className="text-gray-700 leading-relaxed text-lg mb-8">
                            At Apeki Tumba TSS, we follow a competency-based TVET curriculum that emphasizes practical,
                            hands-on learning. Our approach combines theoretical knowledge with real-world application,
                            ensuring students are job-ready upon graduation.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { icon: "🛠️", title: "Hands-On Training", desc: "70% practical work with modern equipment" },
                                { icon: "🏭", title: "Industry Partnerships", desc: "Internships with local businesses" },
                                { icon: "📜", title: "Certification", desc: "Nationally recognized TVET certificates" },
                            ].map((item, index) => (
                                <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                    <div className="text-4xl mb-3">{item.icon}</div>
                                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Academic Calendar */}
                    <Card className="p-8">
                        <h2 className="text-3xl font-bold text-blue-800 mb-8">Academic Calendar 2026-2027</h2>
                        <div className="space-y-6">
                            {[
                                { term: "Term 1", period: "September - December 2026", focus: "Theory & Foundation" },
                                { term: "Term 2", period: "January - April 2027", focus: "Practical Training" },
                                { term: "Term 3", period: "May - August 2027", focus: "Industry Internship" },
                            ].map((item, index) => (
                                <div key={index} className="border-l-4 border-blue-600 pl-6 py-2 bg-blue-50 rounded-r-lg">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="font-bold text-xl text-gray-800">{item.term}</h3>
                                            <p className="text-gray-600">{item.period}</p>
                                        </div>
                                        <span className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                                            {item.focus}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default AcademicsPage;
