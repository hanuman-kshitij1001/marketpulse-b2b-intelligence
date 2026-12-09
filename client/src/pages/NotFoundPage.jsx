import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-slate-900 shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          MarketPulse
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-3 text-slate-600">
          The requested page does not exist.
        </p>
        <Link className="mt-6 inline-block font-semibold text-indigo-600" to="/">
          Return to the home page
        </Link>
      </section>
    </main>
  )
}

export default NotFoundPage
