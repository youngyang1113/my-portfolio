import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import DynamicGradientBackground from './components/DynamicGradientBackground'
import ParticleBackground from './components/ParticleBackground'
import ScrollProgressBar from './components/ScrollProgressBar'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './pages/NotFound'
import { ThemeProvider } from './context/ThemeContext'
import { I18nProvider } from './i18n/I18nContext'
import './App.css'

const Home = lazy(() => import('./pages/Home'))
const Projects = lazy(() => import('./pages/Projects'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))

const pageTransition = {
  initial: { opacity: 0, y: 18, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -12, filter: 'blur(4px)' },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
}

const routes = [
  { path: '/', element: <Home /> },
  { path: '/projects', element: <Projects /> },
  { path: '/about', element: <About /> },
  { path: '/contact', element: <Contact /> },
]

/* 路由分块加载时的占位：只撑高度，不再盖一层全屏 loading */
function PageLoading() {
  return <div className="min-h-[70vh]" aria-busy="true" aria-live="polite" />
}

export default function App() {
  const location = useLocation()

  return (
    <div className="app">
      <ErrorBoundary>
        <ThemeProvider>
          <I18nProvider>
            <DynamicGradientBackground />
            <ParticleBackground />
            <ScrollProgressBar />
            <Navbar />
            <main className="main-content">
              <Suspense fallback={<PageLoading />}>
                <AnimatePresence mode="wait">
                  <Routes location={location} key={location.pathname}>
                    {routes.map((route) => (
                      <Route
                        key={route.path}
                        path={route.path}
                        element={<motion.div {...pageTransition}>{route.element}</motion.div>}
                      />
                    ))}
                    <Route path="/message" element={<Navigate to="/contact" replace />} />
                    <Route
                      path="*"
                      element={
                        <motion.div {...pageTransition}>
                          <NotFound />
                        </motion.div>
                      }
                    />
                  </Routes>
                </AnimatePresence>
              </Suspense>
            </main>
          </I18nProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </div>
  )
}