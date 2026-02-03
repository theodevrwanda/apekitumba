import React, { useState } from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import {
    MapPin,
    Phone,
    Mail,
    MessageCircle,
    Clock,
    Send,
    Facebook,
    Instagram,
    Twitter
} from "../components/Icons";

function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your message! We will get back to you soon.");
        setFormData({ name: "", email: "", phone: "", message: "" });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: "Address",
            content: "Apeki Tumba TSS\nRulindo District, Rwanda",
            color: "blue"
        },
        {
            icon: Phone,
            title: "Phone",
            content: "+250 XXX XXX XXX",
            color: "green"
        },
        {
            icon: Mail,
            title: "Email",
            content: "info@apekitumba.rw",
            color: "purple"
        },
        {
            icon: MessageCircle,
            title: "WhatsApp",
            content: "+250 XXX XXX XXX",
            color: "emerald"
        },
    ];

    return (
        <div className="pt-16">
            <PageHeader
                title="Contact Us"
                subtitle="Get in Touch with Apeki Tumba TSS"
                image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Contact Info Cards */}
                    <div className="grid md:grid-cols-4 gap-6 mb-12">
                        {contactInfo.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <Card key={index} className="p-6 text-center hover:shadow-2xl group">
                                    <div className={`inline - flex items - center justify - center w - 16 h - 16 bg - ${ item.color } -100 rounded - full mb - 4 group - hover: scale - 110 transition - transform`}>
                                        <Icon className={`w - 8 h - 8 text - ${ item.color } -600`} />
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm whitespace-pre-line">{item.content}</p>
                                </Card>
                            );
                        })}
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <Card className="p-8 mb-6 bg-gradient-to-br from-blue-50 to-white">
                                <h2 className="text-3xl font-bold text-blue-800 mb-6 flex items-center space-x-2">
                                    <Clock className="w-8 h-8" />
                                    <span>Office Hours</span>
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                                        <span className="font-semibold text-gray-700">Monday - Friday</span>
                                        <span className="text-blue-600 font-medium">8:00 AM - 5:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                                        <span className="font-semibold text-gray-700">Saturday</span>
                                        <span className="text-blue-600 font-medium">9:00 AM - 1:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                                        <span className="font-semibold text-gray-700">Sunday</span>
                                        <span className="text-gray-500 font-medium">Closed</span>
                                    </div>
                                </div>
                            </Card>

                            {/* Social Media */}
                            <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                                <h3 className="font-bold text-2xl mb-4">Follow Us</h3>
                                <p className="text-blue-100 mb-6">Stay connected on social media</p>
                                <div className="flex space-x-4">
                                    <a
                                        href="#"
                                        className="flex items-center justify-center w-12 h-12 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 hover:scale-110"
                                        aria-label="Facebook"
                                    >
                                        <Facebook className="w-6 h-6" />
                                    </a>
                                    <a
                                        href="#"
                                        className="flex items-center justify-center w-12 h-12 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 hover:scale-110"
                                        aria-label="Instagram"
                                    >
                                        <Instagram className="w-6 h-6" />
                                    </a>
                                    <a
                                        href="#"
                                        className="flex items-center justify-center w-12 h-12 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 hover:scale-110"
                                        aria-label="Twitter"
                                    >
                                        <Twitter className="w-6 h-6" />
                                    </a>
                                </div>
                            </Card>
                        </div>

                        {/* Contact Form */}
                        <Card className="p-8">
                            <h2 className="text-3xl font-bold text-blue-800 mb-6">Send Us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full border-2 border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full border-2 border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full border-2 border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="+250 XXX XXX XXX"
                                    />
                                </div>
                                <div>
                                    <label className="block font-semibold text-gray-700 mb-2">Message *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="w-full border-2 border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        rows="5"
                                        placeholder="Your message"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="group w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2"
                                >
                                    <span>Send Message</span>
                                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </Card>
                    </div>

                    {/* Map */}
                    <div className="mt-12">
                        <Card className="overflow-hidden">
                            <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-96 flex items-center justify-center">
                                <div className="text-center text-gray-600">
                                    <MapPin className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                                    <p className="text-lg font-semibold">Google Maps Embed</p>
                                    <p className="text-sm">Rulindo District, Rwanda</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactPage;
