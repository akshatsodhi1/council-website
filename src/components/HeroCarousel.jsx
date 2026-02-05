import { useState, useEffect } from 'react';
import './HeroCarousel.css';

const slides = [
    {
        id: 1,
        title: "Building Better Connections",
        subtitle: "Bridging the gap between students and faculty",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop" // Meeting/Collaboration image
    },
    {
        id: 2,
        title: "Representing Student Voices",
        subtitle: "Your concerns, our priority",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2670&auto=format&fit=crop" // College crowd/group
    },
    {
        id: 3,
        title: "Crescendo 2024",
        subtitle: "Experience the magic of culture",
        image: "https://images.unsplash.com/photo-1459749411177-287ce3288784?q=80&w=2669&auto=format&fit=crop" // Concert/Stage
    }
];

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="hero-slider">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                >
                    <div className="hero-overlay">
                        <div className="hero-content">
                            <h1>{slide.title}</h1>
                            <p>{slide.subtitle}</p>
                            <button className="hero-btn">Learn More About Us</button>
                        </div>
                    </div>
                </div>
            ))}

            <button className="nav-btn prev" onClick={prevSlide}>&#8249;</button>
            <button className="nav-btn next" onClick={nextSlide}>&#8250;</button>

            <div className="hero-indicators">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`indicator ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
