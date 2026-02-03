import React from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

function StudentsPage() {
    return (
        <div className="pt-16">
            <PageHeader
                title="Student Life"
                subtitle="Clubs, Activities & Achievements"
                image="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Clubs & Activities */}
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold text-blue-800 mb-8 text-center">Clubs & Activities</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { icon: "⚽", title: "Sports", desc: "Football, Basketball, Volleyball", color: "bg-green-50" },
                                { icon: "🎵", title: "Music", desc: "Choir, Traditional Dance", color: "bg-purple-50" },
                                { icon: "🎭", title: "Drama", desc: "Theater & Performance", color: "bg-pink-50" },
                                { icon: "💻", title: "ICT Club", desc: "Coding & Technology", color: "bg-blue-50" },
                                { icon: "🎨", title: "Arts", desc: "Painting & Crafts", color: "bg-yellow-50" },
                                { icon: "📚", title: "Debate", desc: "Public Speaking", color: "bg-red-50" },
                                { icon: "🌱", title: "Environment", desc: "Green Club", color: "bg-green-50" },
                                { icon: "🏕️", title: "Scouts", desc: "Leadership & Adventure", color: "bg-orange-50" },
                            ].map((club, index) => (
                                <Card key={index} className={`p-6 text-center ${club.color} hover:shadow-2xl`}>
                                    <div className="text-5xl mb-3">{club.icon}</div>
                                    <h3 className="font-bold text-lg mb-2">{club.title}</h3>
                                    <p className="text-gray-600 text-sm">{club.desc}</p>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <Card className="p-8 mb-12">
                        <h2 className="text-3xl font-bold text-blue-800 mb-8">Student Achievements</h2>
                        <div className="space-y-6">
                            {[
                                {
                                    title: "National Science Competition 2025",
                                    desc: "Our students won 2nd place in the national science fair with their innovative renewable energy project",
                                    icon: "🏆"
                                },
                                {
                                    title: "District Sports Champions",
                                    desc: "Football team won the district championship for the third consecutive year",
                                    icon: "⚽"
                                },
                                {
                                    title: "Best Debate Team",
                                    desc: "Regional debate competition winners, representing Rwanda at the East African level",
                                    icon: "🎤"
                                },
                            ].map((achievement, index) => (
                                <div key={index} className="flex items-start p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                                    <div className="text-4xl mr-4">{achievement.icon}</div>
                                    <div>
                                        <h3 className="font-bold text-xl text-blue-800 mb-2">{achievement.title}</h3>
                                        <p className="text-gray-700">{achievement.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Counseling */}
                    <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                        <h2 className="text-3xl font-bold mb-4">Counseling & Pastoral Care</h2>
                        <p className="text-blue-100 leading-relaxed text-lg">
                            We provide comprehensive counseling services to support students' emotional and social well-being.
                            Our trained counselors are available to help students with academic challenges, personal issues, and career guidance.
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default StudentsPage;
