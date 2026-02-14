import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const items = [
    {
        number: "01",
        title: "Despidos Injustificados",
        desc: "Defensa integral para recuperar lo que te corresponde por ley."
    },
    {
        number: "02",
        title: "Liquidaciones",
        desc: "Cálculo exacto y negociación de finiquitos justos."
    },
    {
        number: "03",
        title: "Acoso Laboral",
        desc: "Protección legal ante hostigamiento y malas prácticas."
    },
    {
        number: "04",
        title: "Conflictos Sindicales",
        desc: "Asesoría estratégica para derechos colectivos."
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-serif italic text-[#C6A87C]">Áreas de Práctica</h2>
                    <p className="text-white/40 uppercase tracking-widest text-sm mt-4 md:mt-0">Expertise Legal</p>
                </div>

                <div className="flex flex-col">
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 py-12 hover:bg-white/5 transition-colors duration-500 px-4 md:px-8 cursor-default"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-sm text-[#C6A87C] font-mono">{item.number}</span>
                                    <h3 className="text-3xl md:text-5xl font-serif text-white group-hover:translate-x-4 transition-transform duration-500">
                                        {item.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 md:translate-x-4 md:group-hover:translate-x-0">
                                    <p className="text-zinc-400 max-w-sm text-sm leading-relaxed">
                                        {item.desc}
                                    </p>
                                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-[#C6A87C]">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}