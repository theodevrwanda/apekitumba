import React from "react";
import { Link } from "react-router-dom";
import {
    Facebook,
    Instagram,
    Twitter,
    MapPin,
    Phone,
    Mail,
    MessageCircle,
    School
} from "./Icons";

function Footer() {
    return (
        <footer className="bg-gradient-to-b from-blue-900 to-blue-950 text-white">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    {/* About Section */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <School className="w-8 h-8" />
                            <h3 className="font-bold text-xl">Apeki Tumba TSS</h3>
                        </div>
                        <p className="text-blue-200 text-sm leading-relaxed">
                            Excellence in Education. Empowering students in Rulindo, Rwanda to become future leaders.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {[
                                { to: "/gallery", label: "Gallery" },
                                { to: "/calendar", label: "Calendar" },
                                { to: "/parents", label: "Parents Portal" },
                                { to: "/library", label: "Library" },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-blue-200 hover:text-white transition-colors duration-200 flex items-center space-x-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:bg-white transition-colors"></span>
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* More Info */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">More Info</h3>
                        <ul className="space-y-2">
                            {[
                                { to: "/facilities", label: "Facilities" },
                                { to: "/alumni", label: "Alumni" },
                                { to: "/admissions", label: "Admissions" },
                                { to: "/contact", label: "Contact Us" },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-blue-200 hover:text-white transition-colors duration-200 flex items-center space-x-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:bg-white transition-colors"></span>
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Contact</h3>
                        <div className="space-y-3 text-blue-200 text-sm">
                            <div className="flex items-start space-x-2">
                                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <span>Rulindo, Rwanda</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                <span>+250 XXX XXX XXX</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Mail className="w-5 h-5 flex-shrink-0" />
                                <span>info@apekitumba.rw</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <MessageCircle className="w-5 h-5 flex-shrink-0" />
                                <span>+250 XXX XXX XXX</span>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="flex space-x-4 mt-6">
                            <a
                                href="#"
                                className="text-blue-200 hover:text-white transition-all duration-200 hover:scale-110"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-6 h-6" />
                            </a>
                            <a
                                href="#"
                                className="text-blue-200 hover:text-white transition-all duration-200 hover:scale-110"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-6 h-6" />
                            </a>
                            <a
                                href="#"
                                className="text-blue-200 hover:text-white transition-all duration-200 hover:scale-110"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-blue-800 pt-6 text-center">
                    <p className="text-blue-200 text-sm">
                        &copy; {new Date().getFullYear()} Apeki Tumba TSS. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
