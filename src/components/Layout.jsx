import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ErrorBoundary from './ErrorBoundary'
import { profile } from '../data/profile'

const titles = {
  '/': 'Home',
  '/about': 'About',
  '/projects': 'Projects',
  '/contact': 'Contact',
}

export default function Layout() {
  const { pathname } = useLocation()

  // Scroll to top + update the browser tab title on every page change
  useEffect(() => {
    // 'instant' overrides the smooth scrolling set in index.css
    window.scrollTo({ top: 0, behavior: 'instant' })
    const page = titles[pathname] ?? 'Not found'
    document.title = `${page} | ${profile.name}`
  }, [pathname])

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        {/* key: navigating to another page clears a previous error */}
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
