import React from 'react';
import { Link } from '../lib/navigation';
import { FaArrowLeft as ArrowLeft, FaCompass as Compass } from 'react-icons/fa6';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-16 h-16 rounded-3xl bg-sky-100 text-sky-700 flex items-center justify-center mb-6 shadow-sm">
        <Compass size={32} />
      </div>
      <h1 className="text-4xl font-black text-slate-900 mb-2">404 - Page Not Found</h1>
      <p className="text-slate-600 max-w-md mb-8 text-sm">
        The route or technology specification you requested could not be located on the Enchill Nigeria platform.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all"
      >
        <ArrowLeft size={16} />
        <span>Return to Home</span>
      </Link>
    </div>
  );
}
