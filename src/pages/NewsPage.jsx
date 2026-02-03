import React from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

function NewsPage() {
    const news = [
        {
            title: "New Academic Year 2026",
            date: "January 15, 2026",
            content: "We are excited to announce that registration for the new academic year is now open. Join us for excellence in education. Visit our admissions office or apply online to secure your place.",
            image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop",
            category: "Admissions"
        },
        {
            title: "Sports Day Success",
            date: "December 10, 2025",
            content: "Our annual sports day was a tremendous success with over 500 students participating in various sporting activities. The event showcased teamwork, sportsmanship, and athletic excellence.",
            image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
            category: "Events"
        },
        {
            title: "Science Fair Winners",
            date: "November 20, 2025",
            content: "Congratulations to our students who won awards at the district science fair. Their innovative projects on renewable energy and water purification impressed the judges and community.",
            image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop",
            category: "Achievements"
        },
        {
            title: "New Computer Lab Opening",
            date: "October 5, 2025",
            content: "We have opened a new state-of-the-art computer lab with 40 modern computers to enhance ICT education. This facility will provide students with hands-on technology experience.",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
            category: "Facilities"
        },
    ];

    const upcomingEvents = [
        { date: { day: "20", month: "FEB" }, title: "Open Day", desc: "Visit our school and meet our staff" },
        { date: { day: "15", month: "MAR" }, title: "Parents' Meeting", desc: "End of term parents meeting" },
        { date: { day: "01", month: "APR" }, title: "Science Exhibition", desc: "Student science projects showcase" },
    ];

    return (
        <div className="pt-16">
            <PageHeader
                title="News & Events"
                subtitle="Stay Updated with Our Latest Activities"
                image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-blue-800 mb-12 text-center">Latest News</h2>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {news.map((item, index) => (
                            <Card key={index} className="overflow-hidden hover:shadow-2xl">
                                <div
                                    className="h-56 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                ></div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm text-blue-600 font-semibold">{item.category}</span>
                                        <span className="text-sm text-gray-500">{item.date}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{item.content}</p>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Upcoming Events */}
                    <Card className="p-8 bg-gradient-to-br from-blue-50 to-white">
                        <h2 className="text-3xl font-bold text-blue-800 mb-8">Upcoming Events</h2>
                        <div className="space-y-6">
                            {upcomingEvents.map((event, index) => (
                                <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                                    <div className="bg-blue-600 text-white rounded-lg p-4 mr-6 text-center min-w-[80px]">
                                        <div className="text-3xl font-bold">{event.date.day}</div>
                                        <div className="text-sm">{event.date.month}</div>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-xl text-gray-800 mb-1">{event.title}</h3>
                                        <p className="text-gray-600">{event.desc}</p>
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

export default NewsPage;
