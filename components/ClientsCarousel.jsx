export default function ClientsCarousel({ clients = [] }) {
  if (!clients.length) return <div className="text-brown-100">No clients yet.</div>;
  return (
    <div className="flex gap-8 overflow-x-auto py-4">
      {clients.map(c => (
        <div key={c.id} className="min-w-[220px] bg-brown-700 p-6 rounded-xl shadow flex flex-col items-center">
          <img src={c.logo || '/client-placeholder.png'} alt={c.name} className="w-32 h-16 object-contain mb-2" />
          {c.testimonial && <p className="mt-2 text-sm text-brown-100 text-center">"{c.testimonial}"</p>}
        </div>
      ))}
    </div>
  );
}
