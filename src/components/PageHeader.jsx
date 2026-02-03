import React from "react";

function PageHeader({ title, subtitle, image }) {
    return (
        <div
            className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden"
            style={{
                backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.85), rgba(30, 64, 175, 0.85)), url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="relative z-10 text-center text-white px-4 animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold mb-3">{title}</h1>
                {subtitle && (
                    <p className="text-lg md:text-xl text-blue-100">{subtitle}</p>
                )}
            </div>
        </div>
    );
}

export default PageHeader;
