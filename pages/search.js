import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import HeaderNavigation from '../components/HeaderNavigation';
import FooterSubscription from '../components/FooterSubscription';
import { useTranslation } from '../utils/useTranslation';

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;
  const { t } = useTranslation();
  const [results, setResults] = useState({ services: [], team: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (q) {
      setLoading(true);
      // Simulate API call - replace with actual Strapi search
      setTimeout(() => {
        setResults({
          services: [
            { id: 1, title: 'Web Development', slug: 'web-development' },
            { id: 2, title: 'Mobile Apps', slug: 'mobile-apps' }
          ].filter(s => s.title.toLowerCase().includes(q.toLowerCase())),
          team: [
            { id: 1, name: 'John Doe', role: 'Developer' },
            { id: 2, name: 'Jane Smith', role: 'Designer' }
          ].filter(t => t.name.toLowerCase().includes(q.toLowerCase()) || t.role.toLowerCase().includes(q.toLowerCase()))
        });
        setLoading(false);
      }, 500);
    }
  }, [q]);

  return (
    <div className="bg-brown-500 min-h-screen flex flex-col">
      <HeaderNavigation services={[]} />
      <main className="flex-1 max-w-7xl mx-auto px-8 py-16">
        <div className="text-white">
          <h1 className="text-4xl font-bold mb-8">
            {t('search.title', { query: q })}
          </h1>

          {loading ? (
            <div className="text-brown-100">
              {t('search.searching')}
            </div>
          ) : (
            <>
              {/* Services Results */}
              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-6 text-brown-100">
                  {t('search.services')}
                </h2>
                {results.services.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.services.map(service => (
                      <div key={service.id} className="bg-brown-700 p-6 rounded-xl">
                        <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                        <a
                          href={`/services/${service.slug}`}
                          className="text-brown-100 hover:text-white transition"
                        >
                          {t('search.viewDetails')} →
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-brown-100">
                    {t('search.noServicesFound')}
                  </div>
                )}
              </section>

              {/* Team Results */}
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-brown-100">
                  {t('search.teamMembers')}
                </h2>
                {results.team.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.team.map(member => (
                      <div key={member.id} className="bg-brown-700 p-6 rounded-xl">
                        <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                        <p className="text-brown-100">{member.role}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-brown-100">
                    {t('search.noTeamFound')}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </main>
      <FooterSubscription />
    </div>
  );
}
