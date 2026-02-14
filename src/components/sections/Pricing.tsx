import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
    {
        title: "Consulta Inicial",
        price: "Gratis",
        features: [
            "Evaluación de Caso",
            "Cálculo Preliminar",
            "Vía WhatsApp o Chat"
        ],
        cta: "Iniciar Chat",
        highlight: false,
        action: "#"
    },
    {
        title: "Defensa Integral",
        price: "A Resultados",
        features: [
            "Sin anticipos",
            "Cobro al ganar el caso",
            "Representación Total",
            "Gestión de Trámites"
        ],
        cta: "Agendar Cita",
        highlight: true,
        action: "#contact"
    }
];

export function Pricing() {
    return (
        <section id="pricing" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif mb-4">Honorarios Transparentes</h2>
                    <p className="text-white/40 max-w-xl mx-auto">Sin letras chiquitas. Nuestro compromiso es con tu bienestar.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative p-10 border flex flex-col transition-all duration-300 ${plan.highlight
                                ? "bg-white/5 border-[#C6A87C]"
                                : "bg-transparent border-white/10 hover:border-white/20"
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C6A87C] text-black text-[10px] font-bold px-4 py-1 uppercase tracking-widest">
                                    Recomendado
                                </div>
                            )}

                            <h3 className="text-xl font-serif italic text-white mb-2">{plan.title}</h3>
                            <div className="text-4xl md:text-5xl font-serif text-[#C6A87C] mb-8">{plan.price}</div>

                            <ul className="space-y-4 mb-10 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-300 text-sm">
                                        <Check className="w-4 h-4 text-[#C6A87C]" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full rounded-none uppercase tracking-widest text-xs h-12 ${
                                    plan.highlight 
                                    ? "bg-[#C6A87C] hover:bg-[#b0936a] text-black" 
                                    : "bg-transparent border border-white/20 hover:bg-white hover:text-black text-white"
                                }`}
                                onClick={() => window.location.href = plan.action}
                            >
                                {plan.cta}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}