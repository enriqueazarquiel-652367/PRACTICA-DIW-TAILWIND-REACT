import Button from './Button';

const UserCard = ({ name, role, email, avatar }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <img
                src={avatar}
                alt={name}
                className="w-24 h-24 rounded-2xl object-cover shadow-inner bg-slate-100"
            />

            {/* Información */}
            <div className="flex-1 text-center md:text-left">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">{role}</p>
                <h3 className="text-xl font-bold text-slate-900">{name}</h3>
                <p className="text-slate-500 text-sm mb-4">{email}</p>

                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    <Button variant="primary" className="text-sm px-4 py-2">Ver Perfil</Button>
                    <Button variant="secondary" className="text-sm px-4 py-2">Mensaje</Button>
                </div>
            </div>
        </div>
    );
};
export default UserCard;