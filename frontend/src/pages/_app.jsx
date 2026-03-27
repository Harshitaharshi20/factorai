// Global App Component (matches your App.jsx request but in Next.js pages format)
import '../styles/globals.css'

export default function App({ Component, pageProps }) {
  return (
    <div className="app-container">
      <Component {...pageProps} />
    </div>
  )
}
