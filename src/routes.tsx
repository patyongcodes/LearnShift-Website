import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

import Home from './pages/Home';

// Home ships in the main bundle (it is the landing page); every other page loads on demand.
const Students = lazy(() => import('./pages/Students'));
const Parents = lazy(() => import('./pages/Parents'));
const Teachers = lazy(() => import('./pages/Teachers'));
const Privacy = lazy(() => import('./pages/Privacy'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const Download = lazy(() => import('./pages/Download'));
const Faq = lazy(() => import('./pages/Faq'));
const Legal = lazy(() => import('./pages/Legal'));
const WhyLearnShift = lazy(() => import('./pages/WhyLearnShift'));
const NotFound = lazy(() => import('./pages/NotFound'));

export const routes: RouteObject[] = [
  { path: '/', element: <Home /> },
  { path: '/students', element: <Students /> },
  { path: '/parents', element: <Parents /> },
  { path: '/teachers', element: <Teachers /> },
  { path: '/privacy', element: <Privacy /> },
  { path: '/how-it-works', element: <HowItWorks /> },
  { path: '/download', element: <Download /> },
  { path: '/faq', element: <Faq /> },
  { path: '/privacy-policy', element: <Legal kind="privacy" /> },
  { path: '/terms', element: <Legal kind="terms" /> },
  { path: '/why-learnshift', element: <WhyLearnShift /> },
  { path: '*', element: <NotFound /> },
];
