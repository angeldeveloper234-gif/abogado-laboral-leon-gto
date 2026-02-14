import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#030303] text-white border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif mb-12">Ubicación & <br/>Contacto</h2>
                        
                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <MapPin className="w-6 h-6 text-[#C6A87C] shrink-0" />
                                <div>
                                    <h4 className="font-serif text-lg mb-2">Oficina Principal</h4>
                                    <p className="text-zinc-400 leading-relaxed">
                                        Blvr. Mariano Escobedo Pte. 426,<br/>
                                        León, Guanajuato
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <Phone className="w-6 h-6 text-[#C6A87C] shrink-0" />
                                <div>
                                    <h4 className="font-serif text-lg mb-2">Teléfono</h4>
                                    <a href="tel:+524775625405" className="text-zinc-400 hover:text-white transition-colors">
                                        +52 477 562 5405
                                    </a>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <Mail className="w-6 h-6 text-[#C6A87C] shrink-0" />
                                <div>
                                    <h4 className="font-serif text-lg mb-2">Email</h4>
                                    <a href="mailto:contacto@abogadolaboralleon.com" className="text-zinc-400 hover:text-white transition-colors">
                                        contacto@abogadolaboralleon.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[400px] bg-zinc-900 overflow-hidden relative border border-white/10">
                         <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.438994770289!2d-101.68544468506557!3d21.13495498594098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842bbf58e23293d3%3A0x6c66432095034608!2sBlvd.%20Mariano%20Escobedo%20Pte.%20426%2C%20Andrade%2C%2037020%20Le%C3%B3n%2C%20Gto.!5e0!3m2!1sen!2smx!4v1707840000000!5m2!1sen!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0, filter: 'grayscale(100%) invert(100%) contrast(125%) brightness(75%)' }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}