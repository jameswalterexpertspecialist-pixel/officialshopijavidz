import { lazy, Suspense } from 'react';
import { ThemeProvider } from './lib/theme';
import { useHashRoute, parseRoute } from './lib/router';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';

const Footer = lazy(() => import('./components/Footer'));
const FloatingButtons = lazy(() => import('./components/FloatingButtons'));
const AIChatbot = lazy(() => import('./components/AIChatbot'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const PlatformsPage = lazy(() => import('./pages/PlatformsPage'));
const GigsPage = lazy(() => import('./pages/GigsPage'));
const GigDetailPage = lazy(() => import('./pages/GigDetailPage'));
const GrowthPage = lazy(() => import('./pages/GrowthPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function Routes() {
  const { route } = useHashRoute();
  const { segments } = parseRoute(route);

  let page: React.ReactNode;
  if (segments.length === 0) page = <HomePage />;
  else if (segments[0] === 'portfolio' && !segments[1]) page = <PortfolioPage />;
  else if (segments[0] === 'portfolio' && segments[1]) page = <ProjectDetailPage id={segments[1]} />;
  else if (segments[0] === 'services') page = <ServicesPage />;
  else if (segments[0] === 'pricing') page = <PricingPage />;
  else if (segments[0] === 'platforms') page = <PlatformsPage />;
  else if (segments[0] === 'growth') page = <GrowthPage />;
  else if (segments[0] === 'gigs' && !segments[1]) page = <GigsPage />;
  else if (segments[0] === 'gigs' && segments[1]) page = <GigDetailPage id={segments[1]} />;
  else if (segments[0] === 'blog' && !segments[1]) page = <BlogPage />;
  else if (segments[0] === 'blog' && segments[1]) page = <BlogArticlePage id={segments[1]} />;
  else if (segments[0] === 'contact') page = <ContactPage />;
  else if (segments[0] === 'team') page = <TeamPage />;
  else if (segments[0] === 'careers') page = <CareersPage />;
  else if (segments[0] === 'terms') page = <TermsPage />;
  else if (segments[0] === 'admin') page = <AdminPage />;
  else page = <NotFoundPage />;

  const isAdmin = segments[0] === 'admin';

  return (
    <div className="flex min-h-screen flex-col">
      {!isAdmin && <Navbar />}
      <main className="flex-1"><Suspense fallback={<div className="min-h-[60vh]" />}>{page}</Suspense></main>
      {!isAdmin && (
        <Suspense fallback={null}>
          <Footer />
          <FloatingButtons />
          <AIChatbot />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Routes />
    </ThemeProvider>
  );
}
