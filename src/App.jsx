import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Process from './components/Process';
import About from './components/About';
import HomeFaq from './components/HomeFaq';
import HomeInsights from './components/HomeInsights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background3D from './components/Background3D';
import CustomCursor from './components/CustomCursor';
import ServicePage from './pages/ServicePage';
import ServicesPage from './pages/ServicesPage';
import InsightsPage from './pages/InsightsPage';
import ArticlePage from './pages/ArticlePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import SikarPage from './pages/SikarPage';
import NotFoundPage from './pages/NotFoundPage';
import { getRoute, normalizePath } from './seo/routes.js';
import { serviceBySlug } from './content/services.js';
import { insightBySlug } from './content/insights.js';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <TechStack />
      <Process />
      <About />
      <HomeFaq />
      <HomeInsights />
    </>
  );
}

function App({ path: initialPath }) {
  const rawPath =
    typeof window !== 'undefined' ? initialPath || window.location.pathname : initialPath || '/';
  const path = normalizePath(rawPath);
  const route = getRoute(rawPath);

  useEffect(() => {
    const revealElements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    );

    if (typeof IntersectionObserver === 'undefined') {
      revealElements.forEach((el) => el.classList.add('active'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);

  let pageContent;
  if (!route) {
    pageContent = <NotFoundPage />;
  } else {
    switch (route.kind) {
      case 'home':
        pageContent = <HomePage />;
        break;
      case 'servicesHub':
        pageContent = <ServicesPage />;
        break;
      case 'service':
        pageContent = <ServicePage service={serviceBySlug(route.serviceSlug)} />;
        break;
      case 'insights':
        pageContent = <InsightsPage />;
        break;
      case 'article':
        pageContent = <ArticlePage article={insightBySlug(route.articleSlug)} />;
        break;
      case 'about':
        pageContent = <AboutPage />;
        break;
      case 'contact':
        pageContent = <ContactPage />;
        break;
      case 'local':
        pageContent = <SikarPage />;
        break;
      default:
        pageContent = <NotFoundPage />;
    }
  }

  const showContact = route && route.kind !== 'contact';

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <CustomCursor />
      <Background3D />
      <div className="perspective-wrapper">
        <Navbar currentPath={path} />
        <main id="main-content">
          {pageContent}
          {showContact && <Contact />}
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
