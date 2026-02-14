import { motion } from "framer-motion";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative h-screen min-h-[800px] flex flex-col justify-end overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
                    alt="Legal Office" 
                    className="w-full h-full object-cover opacity-60"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 pb-24 md:pb-32">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-6 inline-block border-l-2 border-[#C6A87C] pl-4"
                    >
                        <p className="text-[#C6A87C] uppercase tracking-[0.2em] text-sm font-medium">
                            Est. 190+ Casos | León, Gto
                        </p>
                    </motion.div>

                    <div className="space-y-2">
                        <motion.span 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="block text-white/40 italic text-3xl md:text-5xl font-serif"
                        >
                            Defensa
                        </motion.span>
                        
                        <TextReveal 
                            as="h1" 
                            className="block text-white font-serif tracking-tighter text-[clamp(3.5rem,8vw,9rem)] leading-[0.9]"
                        >
                            LABORAL
                        </TextReveal>

                        <motion.span 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="block text-[#C6A87C] ml-12 md:ml-32 font-serif italic text-4xl md:text-6xl"
                        >
                            HONESTA
                        </motion.span>
                    </div>
                </div>
            </div>
        </section>
    );
}