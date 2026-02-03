import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    Menu,
    X,
    Home,
    Info,
    GraduationCap,
    BookOpen,
    Users,
    Trophy,
    Newspaper,
    Mail,
    School
} from "./Icons";

function Navigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const navItems = [
        { to: "/", label: "Home", icon: Home },
        { to: "/about", label: "About", icon: Info },
        { to: "/admissions", label: "Admissions", icon: GraduationCap },
        { to: "/academics", label: "Academics", icon: BookOpen },
        { to: "/staff", label: "Staff", icon: Users },
        { to: "/students", label: "Students", icon: Trophy },
        { to: "/news", label: "News", icon: Newspaper },
        { to: "/contact", label: "Contact", icon: Mail },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "bg-blue-900/95 backdrop-blur-md shadow-xl py-3"
                    : "bg-gradient-to-r from-blue-800 to-blue-900 py-4"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center">
                    <Link
                        to="/"
                        className="flex items-center space-x-2 text-white text-2xl font-bold hover:text-blue-200 transition-colors group"
                    >
                        <School className="w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
                        <span>Apeki Tumba TSS</span>
                    </Link>

                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-white p-2 hover:bg-blue-700/50 rounded-lg transition-all duration-200"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${location.pathname === item.to
                                            ? "bg-blue-700 text-white shadow-lg"
                                            : "text-blue-100 hover:bg-blue-700/50 hover:text-white"
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-96 mt-4" : "max-h-0"
                        }`}
                >
                    <div className="flex flex-col space-y-2 pb-4">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${location.pathname === item.to
                                            ? "bg-blue-700 text-white shadow-lg"
                                            : "text-blue-100 hover:bg-blue-700/50 hover:text-white"
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;
