import React from "react";
import PageHeader from "../components/PageHeader";

function GalleryPage() {
    const images = [
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&h=400&fit=crop",
    ];

    return (
        <div className="pt-16">
            <PageHeader
                title="Photo Gallery"
                subtitle="Moments from School Life"
                image="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&h=600&fit=crop"
            />

            <div className="py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-6">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer h-64"
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                                    style={{ backgroundImage: `url(${img})` }}
                                ></div>
                                <div className="absolute inset-0 bg-blue-900 opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GalleryPage;
