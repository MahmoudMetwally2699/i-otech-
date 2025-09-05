import '../styles/globals.css';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }) {
  const locale = pageProps?.locale || 'en';
  useEffect(() => { document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'; }, [locale]);
  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  );
}

export default MyApp;
