import Button from './Button';

const LoginForm = () => {
    return (
        <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-slate-900">Bienvenido</h2>
                <p className="text-slate-500 mt-2">Introduce tus datos para acceder</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {/* Input de Email */}
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Email</label>
                    <input
                        type="email"
                        placeholder="usuario@ejemplo.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white outline-none transition-all"
                    />
                </div>

                {/* Input de Password */}
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Contraseña</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white outline-none transition-all"
                    />
                    {/* Mensaje de error simulado */}
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1 ml-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        La contraseña es demasiado corta
                    </p>
                </div>

                {/* Botón de envío */}
                <Button variant="primary" className="w-full py-4 rounded-xl shadow-lg shadow-blue-200">
                    Iniciar Sesión
                </Button>
            </form>
        </div>
    );
};

export default LoginForm;