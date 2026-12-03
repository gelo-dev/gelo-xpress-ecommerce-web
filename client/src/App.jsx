import HeaderSection from './components/Header/header'

export default function App() {
  if (window.location.pathname !== '/') {
    return (
      <main className="site-shell page-section">
        <div className="section-intro">
          <h1 className="section-heading">Page not found</h1>
          <p className="mb-5">The page you requested is unavailable.</p>
          <a className="primary-button" href="/">Back to the storefront</a>
        </div>
      </main>
    )
  }

  return <HeaderSection />
}
