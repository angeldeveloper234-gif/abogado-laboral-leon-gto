import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#030303] min-h-screen flex flex-col md:flex-row">
            {/* Image Side - 50% */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
                    alt="Cliente Satisfecho" 
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-[#C6A87C]/20 mix-blend-multiply" />
            </div>

            {/* Content Side - 50% */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-24 bg-[#0a0a0a] border-l border-white/5">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-md relative"
                >
                    <Quote className="w-12 h-12 text-[#C6A87C] mb-8 opacity-50" />
                    
                    <blockquote className="text-2xl md:text-4xl font-serif leading-tight text-white mb-12">
                        "El Lic. Ciro es muy profesional. Me explicó todo con claridad desde el inicio, siempre estuvo al pendiente y gracias a su apoyo mi caso se resolvió favorablemente."
                    </blockquote>

                    <div className="flex items-center gap-4">
                        <div className="w-12 h-1 bg-[#C6A87C]" />
                        <div>
                            <cite className="block text-white font-medium not-italic tracking-widest uppercase text-sm">
                                Abril Pichardo
                            </cite>
                            <span className="text-white/40 text-xs uppercase tracking-widest">
                                Caso Exitoso
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}