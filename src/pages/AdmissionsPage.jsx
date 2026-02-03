import React from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

function AdmissionsPage() {
    return (
        <div className="pt-16">
            <PageHeader
                title="Admissions & Enrollment"
                subtitle="Join Our Community of Excellence"
                image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Admission Process */}
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold text-blue-800 mb-8 text-center">Admission Process</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { step: "1", title: "Submit Application", desc: "Fill out the application form with required documents" },
                                { step: "2", title: "Document Verification", desc: "Our team reviews your application" },
                                { step: "3", title: "Interview/Assessment", desc: "Student interview and placement test" },
                                { step: "4", title: "Acceptance", desc: "Receive acceptance letter and enroll" },
                            ].map((item, index) => (
                                <Card key={index} className="p-6 text-center hover:shadow-2xl">
                                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                        {item.step}
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Requirements & Dates */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <Card className="p-8">
                            <h2 className="text-2xl font-bold text-blue-800 mb-6">Requirements</h2>
                            <ul className="space-y-4">
                                {[
                                    "Birth certificate (original and copy)",
                                    "Previous school report cards",
                                    "Passport-size photos (4 copies)",
                                    "Parent/Guardian ID copies",
                                    "Transfer letter (if applicable)",
                                    "Medical certificate"
                                ].map((req, index) => (
                                    <li key={index} className="flex items-start">
                                        <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-gray-700">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>

                        <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100">
                            <h2 className="text-2xl font-bold text-blue-800 mb-6">Important Dates</h2>
                            <div className="space-y-4">
                                {[
                                    { event: "Application Opens", date: "January 15, 2026" },
                                    { event: "Application Deadline", date: "March 30, 2026" },
                                    { event: "Open Day", date: "February 20, 2026" },
                                    { event: "New Term Starts", date: "September 1, 2026" },
                                ].map((item, index) => (
                                    <div key={index} className="flex justify-between items-center border-b border-blue-200 pb-3">
                                        <span className="font-semibold text-gray-800">{item.event}</span>
                                        <span className="text-blue-600 font-medium">{item.date}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Fees Structure */}
                    <Card className="p-8 mb-12">
                        <h2 className="text-3xl font-bold text-blue-800 mb-6">Fees Structure</h2>
                        <p className="text-gray-700 mb-6 text-lg">
                            Our fees are competitive and designed to be accessible to families. We offer flexible payment plans.
                        </p>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-blue-100">
                                        <th className="p-4 text-left font-bold text-blue-800">Level</th>
                                        <th className="p-4 text-left font-bold text-blue-800">Annual Fees</th>
                                        <th className="p-4 text-left font-bold text-blue-800">Per Term</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { level: "Nursery", annual: "XXX,XXX RWF", term: "XXX,XXX RWF" },
                                        { level: "Primary (P1-P6)", annual: "XXX,XXX RWF", term: "XXX,XXX RWF" },
                                        { level: "Secondary (S1-S3)", annual: "XXX,XXX RWF", term: "XXX,XXX RWF" },
                                        { level: "Senior (S4-S6)", annual: "XXX,XXX RWF", term: "XXX,XXX RWF" },
                                    ].map((row, index) => (
                                        <tr key={index} className="border-b hover:bg-blue-50 transition-colors">
                                            <td className="p-4 font-semibold">{row.level}</td>
                                            <td className="p-4">{row.annual}</td>
                                            <td className="p-4">{row.term}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* CTA */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-12 rounded-2xl text-center shadow-2xl">
                        <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
                        <p className="text-xl mb-8 text-blue-100">Download our application form or apply online today</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
                                Download Form
                            </button>
                            <button className="bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-950 transform hover:scale-105 transition-all duration-300 shadow-lg border-2 border-white">
                                Apply Online
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdmissionsPage;
