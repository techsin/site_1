
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Service, Testimonial, Differentiator, TeamMember } from './types';

// --- ICONS (as components for reusability) ---
const WrenchIcon = () => <i className="fa-solid fa-wrench text-3xl text-green-500"></i>;
const FireExtinguisherIcon = () => <i className="fa-solid fa-fire-extinguisher text-3xl text-green-500"></i>;
const FaucetIcon = () => <i className="fa-solid fa-faucet-drip text-3xl text-green-500"></i>;
const MagnifyingGlassIcon = () => <i className="fa-solid fa-magnifying-glass text-3xl text-green-500"></i>;
const BathIcon = () => <i className="fa-solid fa-bath text-3xl text-green-500"></i>;
const BuildingIcon = () => <i className="fa-solid fa-building text-3xl text-green-500"></i>;
const FamilyIcon = () => <i className="fa-solid fa-people-roof text-3xl text-green-500"></i>;
const TagIcon = () => <i className="fa-solid fa-tag text-3xl text-green-500"></i>;
const ClockIcon = () => <i className="fa-solid fa-clock text-3xl text-green-500"></i>;
const LeafIcon = () => <i className="fa-solid fa-leaf text-3xl text-green-500"></i>;
const MedalIcon = () => <i className="fa-solid fa-medal text-3xl text-green-500"></i>;
const ShieldIcon = () => <i className="fa-solid fa-shield-halved text-3xl text-green-500"></i>;
const HandshakeIcon = () => <i className="fa-solid fa-handshake-angle text-3xl text-green-500"></i>;


// --- DATA ---
const services: Service[] = [
  { icon: <WrenchIcon />, title: "Emergency Repairs", description: "24/7 rapid response for bursts, leaks, and blockages." },
  { icon: <FireExtinguisherIcon />, title: "Water Heater", description: "Expert installation, repair, and maintenance for all models." },
  { icon: <FaucetIcon />, title: "Drain Cleaning", description: "Advanced hydro-jetting to clear the toughest clogs." },
  { icon: <MagnifyingGlassIcon />, title: "Leak Detection", description: "State-of-the-art technology to find and fix hidden leaks." },
  { icon: <BathIcon />, title: "Remodeling", description: "Full plumbing services for your new kitchen or bathroom." },
  { icon: <BuildingIcon />, title: "Commercial Services", description: "Reliable plumbing solutions for businesses and properties." }
];

const testimonials: Testimonial[] = [
    { quote: "FlowPro was a lifesaver! They arrived in 45 minutes for our burst pipe at 2 AM. Professional, fast, and fair pricing.", author: "Sarah J.", location: "Williamsburg, Brooklyn", image: "https://picsum.photos/100/100?random=1" },
    { quote: "I've used them for both my home and my rental property. Consistently excellent work. The new water heater works perfectly.", author: "Michael B.", location: "Park Slope, Brooklyn", image: "https://picsum.photos/100/100?random=2" },
    { quote: "The team that handled our bathroom remodel was fantastic. Clean, respectful, and the quality of work is top-notch.", author: "Jessica L.", location: "Brooklyn Heights", image: "https://picsum.photos/100/100?random=3" },
];

const differentiators: Differentiator[] = [
    { icon: <FamilyIcon />, title: "Family-Owned & Operated", description: "Serving Brooklyn with pride and personal accountability since 2005." },
    { icon: <TagIcon />, title: "Flat-Rate Pricing", description: "No surprises. You approve the transparent, upfront price before we start." },
    { icon: <ClockIcon />, title: "90-Min Emergency Response", description: "Our guarantee to be there when you need us most, day or night." },
    { icon: <LeafIcon />, title: "Eco-Friendly Solutions", description: "Water-saving fixtures and sustainable practices to protect our planet." },
    { icon: <MedalIcon />, title: "Discounts Available", description: "We proudly offer discounts for military members and senior citizens." },
    { icon: <ShieldIcon />, title: "Lifetime Warranty", description: "Ask about our lifetime warranty on select services for your peace of mind." },
    { icon: <HandshakeIcon />, title: "24/7 Live Support", description: "A real person, ready to help, anytime you call. No answering machines." }
];

const teamMembers: TeamMember[] = [
    { name: "John D.", title: "Master Plumber, Owner", image: "https://picsum.photos/200/200?random=4" },
    { name: "Mike R.", title: "Lead Technician", image: "https://picsum.photos/200/200?random=5" },
    { name: "Carlos V.", title: "Drain Specialist", image: "https://picsum.photos/200/200?random=6" },
    { name: "David S.", title: "Service Expert", image: "https://picsum.photos/200/200?random=7" }
];


// --- UTILITY COMPONENTS ---

const AnimatedCounter: React.FC<{ target: number }> = ({ target }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);

    const animate = useCallback(() => {
        const duration = 1500;
        const start = 0;
        const end = target;
        let startTime: number | null = null;

        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * (end - start) + start));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    }, [target]);
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    animate();
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [animate]);

    return <span ref={ref}>{count}</span>;
};

// --- SECTIONAL COMPONENTS ---

const Header: React.FC<{ onMenuToggle: () => void }> = ({ onMenuToggle }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: "#services", label: "Services" },
        { href: "#why-us", label: "Why Us" },
        { href: "#reviews", label: "Reviews" },
        { href: "#contact", label: "Contact" }
    ];

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <a href="#" className="flex items-center space-x-2">
                        <i className="fa-solid fa-faucet-drip text-3xl text-green-400"></i>
                        <span className="text-2xl font-bold text-white">FlowPro</span>
                    </a>
                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className="text-gray-300 hover:text-white transition-colors duration-200">{link.label}</a>
                        ))}
                    </nav>
                    <div className="flex items-center space-x-4">
                        <a href="tel:1-800-555-PLUM" className="hidden sm:block text-white font-semibold hover:text-green-400 transition-colors">
                            <i className="fa-solid fa-phone mr-2"></i>1-800-555-PLUM
                        </a>
                        <a href="#contact" className="bg-green-500 text-white font-bold py-2 px-4 rounded-md hover:bg-green-600 transition-all duration-300 transform hover:scale-105">
                            Book Now
                        </a>
                        <button onClick={onMenuToggle} className="md:hidden text-white text-2xl" aria-label="Open menu">
                            <i className="fa-solid fa-bars"></i>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

const MobileMenu: React.FC<{ isOpen: boolean; onMenuToggle: () => void }> = ({ isOpen, onMenuToggle }) => {
    if (!isOpen) return null;

    const navLinks = [
        { href: "#services", label: "Services" },
        { href: "#why-us", label: "Why Us" },
        { href: "#reviews", label: "Reviews" },
        { href: "#contact", label: "Contact" }
    ];

    return (
        <div className="fixed inset-0 bg-slate-900/95 z-50 flex flex-col items-center justify-center space-y-8 md:hidden">
            <button onClick={onMenuToggle} className="absolute top-6 right-6 text-white text-3xl" aria-label="Close menu">
                <i className="fa-solid fa-times"></i>
            </button>
            {navLinks.map(link => (
                <a key={link.href} href={link.href} onClick={onMenuToggle} className="text-gray-300 hover:text-white text-3xl font-bold transition-colors duration-200">{link.label}</a>
            ))}
             <a href="#contact" onClick={onMenuToggle} className="bg-green-500 text-white font-bold py-4 px-8 rounded-md text-xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105">
                Book Now
            </a>
        </div>
    );
};


const Hero = () => (
    <section className="relative bg-slate-800 text-white h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://picsum.photos/1600/1200?blur=2&random=10')" }}></div>
        <div className="absolute inset-0 bg-slate-900 opacity-60"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 text-shadow-lg">
                24/7 Emergency Plumbing in Brooklyn
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                Licensed, Bonded & Insured. Your trusted local experts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#contact" className="bg-green-500 text-white text-lg font-bold py-4 px-8 rounded-md hover:bg-green-600 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto">
                    Get a Free Quote
                </a>
                <a href="tel:1-800-555-PLUM" className="bg-transparent border-2 border-white text-white text-lg font-bold py-4 px-8 rounded-md hover:bg-white hover:text-slate-900 transition-all duration-300 w-full sm:w-auto">
                    <i className="fa-solid fa-phone mr-3"></i> Call for Help
                </a>
            </div>
            <div className="mt-12 flex justify-center items-center gap-x-6 sm:gap-x-12">
                <div className="flex flex-col items-center">
                    <i className="fa-solid fa-certificate text-3xl text-green-400"></i>
                    <span className="mt-2 text-sm">Licensed Plumber</span>
                </div>
                <div className="flex flex-col items-center">
                    <i className="fa-solid fa-shield-halved text-3xl text-green-400"></i>
                    <span className="mt-2 text-sm">Bonded & Insured</span>
                </div>
                <div className="flex flex-col items-center">
                    <i className="fa-solid fa-business-time text-3xl text-green-400"></i>
                    <span className="mt-2 text-sm">15+ Years Experience</span>
                </div>
            </div>
        </div>
    </section>
);

const Services = () => (
    <section id="services" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Our Plumbing Services</h2>
                <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Comprehensive solutions for your home and business, delivered with expertise and care.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
                        <div className="mb-4">{service.icon}</div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
                        <p className="text-slate-600">{service.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const WhyChooseUs = () => (
    <section id="why-us" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Why Brooklyn Trusts FlowPro</h2>
                <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">We're more than just plumbers; we're your neighbors committed to quality and reliability.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {differentiators.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4 p-6 bg-slate-50 rounded-lg">
                        <div className="flex-shrink-0">{item.icon}</div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                            <p className="mt-1 text-slate-600">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const SocialProof = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="reviews" className="py-20 bg-slate-900 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our Customers Say</h2>
                        <div className="flex items-center space-x-2 text-2xl text-yellow-400 mb-6">
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <i className="fa-solid fa-star"></i>
                            <span className="text-white text-3xl font-bold ml-4">
                                <AnimatedCounter target={500} />+ Five-Star Reviews
                            </span>
                        </div>
                        <div className="relative bg-slate-800 p-8 rounded-lg min-h-[280px] flex flex-col justify-between">
                            <i className="fa-solid fa-quote-left text-3xl text-green-500 absolute top-4 left-4 opacity-20"></i>
                            <p className="text-lg text-gray-300 italic mb-6 z-10">"{testimonials[currentIndex].quote}"</p>
                            <div className="z-10">
                                <p className="font-bold text-white">{testimonials[currentIndex].author}</p>
                                <p className="text-sm text-gray-400">{testimonials[currentIndex].location}</p>
                            </div>
                             <div className="absolute bottom-6 right-6 flex space-x-3">
                                <button onClick={prevTestimonial} className="bg-slate-700 hover:bg-green-500 rounded-full w-10 h-10 flex items-center justify-center transition-colors">
                                    <i className="fa-solid fa-chevron-left"></i>
                                </button>
                                <button onClick={nextTestimonial} className="bg-slate-700 hover:bg-green-500 rounded-full w-10 h-10 flex items-center justify-center transition-colors">
                                    <i className="fa-solid fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <img src="https://picsum.photos/400/300?random=21" alt="Plumbing before" className="rounded-lg shadow-lg aspect-[4/3] object-cover" />
                        <img src="https://picsum.photos/400/300?random=22" alt="Plumbing after" className="rounded-lg shadow-lg aspect-[4/3] object-cover" />
                        <img src="https://picsum.photos/400/300?random=23" alt="Kitchen plumbing" className="rounded-lg shadow-lg aspect-[4/3] object-cover" />
                        <img src="https://picsum.photos/400/300?random=24" alt="Bathroom plumbing" className="rounded-lg shadow-lg aspect-[4/3] object-cover" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const Team = () => (
    <section id="team" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Our Certified Professionals</h2>
                <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Meet the friendly, licensed experts ready to solve your plumbing problems.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                    <div key={index} className="text-center">
                        <img src={member.image} alt={member.name} className="w-40 h-40 rounded-full mx-auto mb-4 shadow-lg object-cover" />
                        <h3 className="text-xl font-bold text-slate-800">{member.name}</h3>
                        <p className="text-green-600 font-semibold">{member.title}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const CtaSection = () => (
    <section className="bg-green-500 text-white">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold mb-4">Get 10% Off Your First Service!</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
                Mention this offer when you call or book online. Fast, reliable service is just a click away.
            </p>
            <a href="#contact" className="bg-white text-green-600 text-lg font-bold py-4 px-8 rounded-md hover:bg-slate-100 transition-all duration-300 transform hover:scale-105">
                Schedule Service Now
            </a>
        </div>
    </section>
);

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', phone: '', email: '', service: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to a server
        console.log(formState);
        setIsSubmitted(true);
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Request a Free Estimate</h2>
                        <p className="mt-4 text-lg text-slate-600 mb-8">Fill out the form below or call us for immediate assistance. We're ready to help 24/7.</p>
                        <div className="space-y-6">
                            <p className="flex items-center text-lg"><i className="fa-solid fa-phone text-green-500 w-6 mr-3"></i> <a href="tel:1-800-555-PLUM" className="text-slate-800 hover:text-green-600 font-bold">1-800-555-PLUM</a> (Emergency)</p>
                            <p className="flex items-center text-lg"><i className="fa-solid fa-sms text-green-500 w-6 mr-3"></i> <a href="sms:1-800-555-PLUM" className="text-slate-800 hover:text-green-600 font-bold">Text Us For Fastest Response</a></p>
                            <p className="flex items-center text-lg"><i className="fa-solid fa-map-marker-alt text-green-500 w-6 mr-3"></i> <span className="text-slate-600">123 Flatbush Ave, Brooklyn, NY 11217</span></p>
                        </div>
                        <div className="mt-8 p-6 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-slate-800 mb-2">Our Guarantees:</h3>
                            <ul className="list-disc list-inside text-slate-600 space-y-1">
                                <li>100% Satisfaction Guarantee</li>
                                <li>No Service Call Fees With Repair</li>
                                <li>Price Match Promise</li>
                            </ul>
                        </div>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-lg shadow-lg">
                        {isSubmitted ? (
                             <div className="text-center p-8">
                                <i className="fa-solid fa-check-circle text-5xl text-green-500 mb-4"></i>
                                <h3 className="text-2xl font-bold text-slate-800">Thank You!</h3>
                                <p className="text-slate-600 mt-2">Your request has been sent. We'll be in touch shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <input type="text" name="name" placeholder="Your Name" required className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none" onChange={handleChange} />
                                <input type="tel" name="phone" placeholder="Phone Number" required className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none" onChange={handleChange} />
                                <input type="email" name="email" placeholder="Email Address" required className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none" onChange={handleChange} />
                                <select name="service" required className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none bg-white" onChange={handleChange}>
                                    <option value="">Select a service...</option>
                                    <option>Emergency Repair</option>
                                    <option>Drain Cleaning</option>
                                    <option>Water Heater</option>
                                    <option>Remodeling</option>
                                    <option>Other</option>
                                </select>
                                <textarea name="message" placeholder="Briefly describe the issue..." rows={4} className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none" onChange={handleChange}></textarea>
                                <button type="submit" className="w-full bg-green-500 text-white font-bold py-3 px-6 rounded-md hover:bg-green-600 transition-all duration-300 text-lg">
                                    Request Free Estimate
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="bg-slate-900 text-gray-400">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <a href="#" className="flex items-center space-x-2 mb-4">
                        <i className="fa-solid fa-faucet-drip text-3xl text-green-400"></i>
                        <span className="text-2xl font-bold text-white">FlowPro</span>
                    </a>
                    <p className="text-sm">Your trusted, family-owned plumbing partner in Brooklyn, NY.</p>
                </div>
                <div>
                    <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#services" className="hover:text-white">Services</a></li>
                        <li><a href="#why-us" className="hover:text-white">Why Choose Us</a></li>
                        <li><a href="#contact" className="hover:text-white">Get a Quote</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-white font-semibold mb-4">Contact Us</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-start"><i className="fa-solid fa-map-marker-alt w-4 mt-1 mr-2 text-green-400"></i> 123 Flatbush Ave, Brooklyn, NY</li>
                        <li className="flex items-center"><i className="fa-solid fa-phone w-4 mr-2 text-green-400"></i> <a href="tel:1-800-555-PLUM" className="hover:text-white">1-800-555-PLUM</a></li>
                        <li className="flex items-center"><i className="fa-solid fa-envelope w-4 mr-2 text-green-400"></i> <a href="mailto:contact@flowpro.com" className="hover:text-white">contact@flowpro.com</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-white text-xl"><i className="fa-brands fa-facebook-f"></i></a>
                        <a href="#" className="hover:text-white text-xl"><i className="fa-brands fa-instagram"></i></a>
                        <a href="#" className="hover:text-white text-xl"><i className="fa-brands fa-yelp"></i></a>
                    </div>
                </div>
            </div>
            <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} FlowPro Plumbing Solutions. All Rights Reserved.</p>
            </div>
        </div>
    </footer>
);

export default function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleMenuToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    
    return (
        <div className="bg-white font-sans text-slate-700">
            <Header onMenuToggle={handleMenuToggle} />
            <MobileMenu isOpen={isMenuOpen} onMenuToggle={handleMenuToggle} />
            <main>
                <Hero />
                <Services />
                <WhyChooseUs />
                <SocialProof />
                <CtaSection />
                <Team />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}