// components/TeamGrid.jsx
import { useTranslation } from '../utils/useTranslation';

export default function TeamGrid({ members = [] }) {
  const { t } = useTranslation();

  if (!members.length) return <div className="text-brown-100">{t('team.noMembers')}</div>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {members.map((m) => (
        <div
          key={m.id}
          className="bg-brown-700 p-8 rounded-2xl shadow-soft text-center flex flex-col items-center"
        >
          <img
            src={m.photo || "/avatar-placeholder.png"}
            alt={m.name}
            className="w-28 h-28 object-cover rounded-full mb-4 border-4 border-brown-100 grayscale hover:grayscale-0 transition"
          />
          <h3 className="font-semibold text-lg text-white">{m.name}</h3>
          <p className="text-sm text-brown-100">{typeof m.role === 'string' && m.role.includes('.') ? t(m.role) : m.role}</p>
        </div>
      ))}
    </div>
  );
}
