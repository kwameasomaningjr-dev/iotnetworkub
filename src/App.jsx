import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const InitiativesPage = lazy(() => import('./pages/InitiativesPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const JoinPage = lazy(() => import('./pages/JoinPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function RouteSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="container-shell py-20"
    >
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-full animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
      </div>
      <span className="sr-only">Loading page content…</span>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<RouteSkeleton />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/initiatives" element={<InitiativesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
