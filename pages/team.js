import HeaderNavigation from '../components/HeaderNavigation';
import TeamGrid from '../components/TeamGrid';
import FooterSubscription from '../components/FooterSubscription';
import { useTranslation } from '../utils/useTranslation';

export default function TeamPage({ team = [] }) {
  const { t } = useTranslation();

  return (
    <div className="bg-brown-500 min-h-screen flex flex-col">
      <HeaderNavigation services={[]} />
      <main className="flex-1 max-w-7xl mx-auto px-8 py-16">
        <div className="text-white">
          <h1 className="text-4xl font-bold mb-8">
            {t('team.title')}
          </h1>
          <p className="text-lg text-brown-100 mb-12">
            {t('team.subtitle')}
          </p>
          <TeamGrid members={team} />
        </div>
      </main>
      <FooterSubscription />
    </div>
  );
}

export async function getStaticProps() {
  // In production, fetch team data from Strapi
  const team = [
    {
      id: 1,
      name: 'Ahmed Hassan',
      role: 'team.roles.leadDeveloper',
  photo: '/team/ahmed.png'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'team.roles.uxuiDesigner',
  photo: '/team/sarah.png'
    },
    {
      id: 3,
      name: 'Mohammed Ali',
      role: 'team.roles.projectManager',
  photo: '/team/mohammed.png'
    }
  ];

  return {
    props: { team },
    revalidate: 3600 // revalidate every hour
  };
}
