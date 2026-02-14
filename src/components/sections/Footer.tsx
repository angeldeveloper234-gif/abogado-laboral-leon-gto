export function Footer() {
    return (
        <footer className="bg-[#030303] text-white py-12 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold tracking-widest font-serif mb-2">ABOGADO LABORAL</h3>
                    <p className="text-xs text-white/30 uppercase tracking-widest">
                        © 2024 Lic. Ciro Gonzáles. Todos los derechos reservados.
                    </p>
                </div>
                
                <div className="flex gap-8">
                    <a href="#" className="text-xs text-white/40 hover:text-[#C6A87C] uppercase tracking-widest transition-colors">Aviso de Privacidad</a>
                </div>
            </div>
        </footer>
    );
}