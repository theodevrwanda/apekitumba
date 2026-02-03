import React from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

function StaffPage() {
    const staff = [
        { name: "Jean Baptiste Uwimana", role: "Headteacher", subject: "Administration", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop" },
        { name: "Marie Claire Mukamana", role: "Deputy Head", subject: "Mathematics", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" },
        { name: "Peter Uwase", role: "Teacher", subject: "English", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
        { name: "Grace Ingabire", role: "Teacher", subject: "Science", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" },
        { name: "David Nkusi", role: "Teacher", subject: "History", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" },
        { name: "Sarah Uwera", role: "Teacher", subject: "French", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop" },
    ];

    return (
        <div className="pt-16">
            <PageHeader
                title="Our Staff & Faculty"
                subtitle="Meet Our Dedicated Team of Educators"
                image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto">
                        Our dedicated team of experienced educators is committed to student success and excellence in education
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {staff.map((person, index) => (
                            <Card key={index} className="overflow-hidden group">
                                <div className="relative overflow-hidden">
                                    <div
                                        className="h-64 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                                        style={{ backgroundImage: `url(${person.image})` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-transparent opacity-60"></div>
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-gray-800 mb-1">{person.name}</h3>
                                    <p className="text-blue-600 font-semibold mb-2">{person.role}</p>
                                    <p className="text-gray-600">{person.subject}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StaffPage;
