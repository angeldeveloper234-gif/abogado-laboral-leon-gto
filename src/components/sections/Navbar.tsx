import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { href: "#features", label: "Áreas" },
        { href: "#testimonials", label: "Testimonios" },
        { href: "#pricing", label: "Honorarios" },
        { href: "#contact", label: "Contacto" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030303]/80 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <a href="#" className="text-xl md:text-2xl font-bold tracking-widest text-white font-serif">
                    ABOGADO LABORAL<span className="text-[#C6A87C]">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-xs uppercase tracking-[0.2em] font-medium text-white/60 hover:text-[#C6A87C] transition-colors font-sans"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="flex items-center gap-4 ml-8">
                        <Button 
                            className="bg-[#C6A87C] hover:bg-[#b0936a] text-black font-sans uppercase tracking-widest text-xs h-10 px-6 rounded-none"
                            onClick={() => window.location.href = 'tel:+524775625405'}
                        >
                            <Phone className="w-3 h-3 mr-2" />
                            Llamar Ahora
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-[#030303] border-b border-white/10"
                >
                    <div className="flex flex-col p-4 gap-4">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm uppercase tracking-widest text-white/80 hover:text-[#C6A87C] py-2"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <Button 
                             className="w-full bg-[#C6A87C] text-black rounded-none"
                             onClick={() => window.location.href = 'tel:+524775625405'}
                        >
                            Llamar Ahora
                        </Button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}