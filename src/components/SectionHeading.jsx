import React from 'react';

/**
 * Reusable SectionHeading component with diamond bullet, label, and gradient border.
 * @param {string} label - Heading title text.
 * @param {string} className - Optional container styling overrides.
 */
export default function SectionHeading({ label, className = '' }) {
    return (
        <div className={`flex items-center gap-3 mt-2 mb-4 ${className}`}>
            <span className="text-[#0181ca] dark:text-sky-400 text-lg">❖</span>
            <h2 className="md:text-xl text-lg font-semibold text-[#0181ca] dark:text-sky-400 whitespace-nowrap">{label}</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-sky-200 dark:from-sky-800 to-transparent"></span>
        </div>
    );
}
