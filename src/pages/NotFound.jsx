import { Link } from 'react-router-dom';

export default function NotFound({ message = 'Page not found' }) {
  return (
    <div className="flex-1 flex items-center justify-center py-24 px-6">
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted mb-1">404</p>
        <h1 className="font-serif text-3xl font-semibold text-ink">{message}</h1>
        <p className="text-xs text-charcoal mt-2">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="inline-block mt-6 px-6 py-2.5 bg-ink text-white text-[11px] uppercase tracking-[0.1em] font-medium hover:bg-charcoal transition">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
