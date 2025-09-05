import { useRouter } from 'next/router';
import HeaderNavigation from '../../components/HeaderNavigation';
import FooterSubscription from '../../components/FooterSubscription';
import { useTranslation } from '../../utils/useTranslation';

function ServicePage({ service }) {
  const router = useRouter();
  const { id } = router.query;
  const { t } = useTranslation();

  if (router.isFallback) {
    return <div>{t('common.loading')}</div>;
  }

  return (
    <div className="bg-brown-500 min-h-screen flex flex-col">
      <HeaderNavigation services={[]} />
      <main className="flex-1 max-w-7xl mx-auto px-8 py-16">
        <div className="text-white">
          <h1 className="text-4xl font-bold mb-8">
            {t('service.title', { id })}
          </h1>
          <p className="text-lg text-brown-100 mb-6">
            {t('service.detailsFromCMS')}
          </p>
          <div className="bg-brown-700 p-8 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">
              {t('service.overview')}
            </h2>
            <p className="text-brown-100">
              {t('service.contentFromCMS')}
            </p>
          </div>
        </div>
      </main>
      <FooterSubscription />
    </div>
  );
}

export default ServicePage;

export async function getStaticPaths() {
  // In production, fetch paths from Strapi
  const paths = [
    { params: { id: 'web-development' } },
    { params: { id: 'mobile-apps' } },
    { params: { id: 'consulting' } }
  ];

  return {
    paths,
    fallback: 'blocking'
  };
}

export async function getStaticProps({ params }) {
  // In production, fetch service data from Strapi API
  const service = {
    id: params.id,
    title: `Service ${params.id}`,
    description: 'Service description from CMS'
  };

  return {
    props: {
      service
    },
    revalidate: 60
  };
}
