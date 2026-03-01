import Navbar from './components/Navbar';
import UserCard from './components/UserCard';
import LoginForm from './components/LoginForm';

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Barra de Navegación */}
      <Navbar />

      {/* 2. Contenido Principal */}
      <main className="container mx-auto px-4 pt-32 pb-20 space-y-16">

        {/* Sección de Login */}
        <section>
          <LoginForm />
        </section>

        {/* Sección de Tarjetas de Usuario */}
        <section className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 px-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Panel de Administración</h2>
              <p className="text-slate-500">Gestiona los usuarios activos en la plataforma</p>
            </div>
          </div>

          <div className="grid gap-6">
            <UserCard
              name="Beatriz García"
              role="Senior Designer"
              email="beatriz.g@estudio.com"
              avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Beatriz"
            />
            <UserCard
              name="Marcos Soler"
              role="Fullstack Developer"
              email="marcos.dev@proyect.com"
              avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcos"
            />
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;