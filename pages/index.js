import HeaderNavigation from '../components/HeaderNavigation';
import HeroSlider from '../components/HeroSlider';
import TeamGrid from '../components/TeamGrid';
import ClientsCarousel from '../components/ClientsCarousel';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import FooterSubscription from '../components/FooterSubscription';
import { useTranslation } from '../utils/useTranslation';

export default function Home({ services = [], team = [], clients = [], slides = [] }) {
  const { t } = useTranslation();

  return (
    <div className="bg-brown-500 min-h-screen flex flex-col">
      <HeaderNavigation services={services} />
      <main className="flex-1">
        <HeroSlider slides={slides} />

        <section className="max-w-7xl mx-auto px-8 py-16">
          <h2 className="text-3xl font-bold mb-8 text-white">
            {t('home.ourTeam')}
          </h2>
          <TeamGrid members={team} />
        </section>

        <TestimonialsCarousel items={clients} />
      </main>
      <FooterSubscription />
    </div>
  );
}

export async function getStaticProps() {
  // Sample data - replace with Strapi API calls
  const services = [
    { id: 1, title: 'Web Development', slug: 'web-development' },
    { id: 2, title: 'Mobile Apps', slug: 'mobile-apps' },
    { id: 3, title: 'Consulting', slug: 'consulting' }
  ];

  const team = [
    { id: 1, name: 'Ahmed Hassan', role: 'Lead Developer', photo: '/team/ahmed.png' },
    { id: 2, name: 'Sarah Johnson', role: 'UX/UI Designer', photo: '/team/sarah.png' },
    { id: 3, name: 'Mohammed Ali', role: 'Project Manager', photo: '/team/mohammed.png' }
  ];

  const clients = [
    {
      id: 1,
      name: 'Mohammed Saif',
      role: 'CEO/Company',
      quote: 'testimonials.quote1',
  avatar: '/avatar-placeholder.png'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      quote: 'testimonials.quote2',
  avatar: '/team/sarah.png'
    }
  ];

  const slides = [
    {
      id: 1,
      type: 'image',
  src: '/hero/slide1.jpg',
      title: 'Lorem Ipsum',
      subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      cta: { label: 'Read More', href: '/about' }
    },
    {
      id: 2,
      type: 'image',
  src: '/hero/slide2.jpg',
      title: 'Dolor Sit Amet',
      subtitle: 'Sed do eiusmod tempor incididunt ut labore et dolore magna.',
      cta: { label: 'Get Started', href: '/contact' }
    }
  ];

  return {
    props: { services, team, clients, slides },
    revalidate: 3600 // revalidate every hour
  };
}
