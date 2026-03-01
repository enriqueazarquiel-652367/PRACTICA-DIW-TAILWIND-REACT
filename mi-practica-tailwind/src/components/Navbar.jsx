const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center z-50">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
                <span className="text-xl font-bold tracking-tight text-slate-800">PRÁCTICA</span>
            </div>

            {/* Menú para pantallas grandes (md) */}
            <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
                <a href="#" className="hover:text-blue-600 transition-colors">Dashboard</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Usuarios</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Configuración</a>
            </div>

            <button className="md:hidden p-2 text-slate-600">☰</button>
        </nav>
    );
};
export default Navbar;