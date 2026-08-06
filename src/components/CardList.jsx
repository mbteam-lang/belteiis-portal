import React from 'react';
export default function CardList({
    image,
    title,
    description,
    onClick,
    className = ''
}) {
    return (
        <div
            onClick={onClick}
            className={`group mt-1 md:mt-4 flex items-center gap-2 md:gap-4 rounded-xl border border-slate-200 bg-white p-3 text-left shadow-sm transition-all duration-200 cursor-pointer hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/40 dark:hover:bg-slate-800 ${className}`}
            
        >
            {/* Image Thumbnail Box */}
            {image && (
                <div
                    className="flex h-[85px] w-[85px] flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/90 md:h-[100px] md:w-[100px]"
                >
                    <img
                        src={image}
                        alt={typeof title === 'string' ? title : "Program Thumbnail"}
                        className="h-full w-full rounded object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
            )}

            {/* Content Area */}
            <div className="min-w-0 flex-grow px-1 sm:px-2">
                <h3
                    className="line-clamp-2 text-sm font-semibold leading-snug text-[#0180ca] transition-colors group-hover:text-blue-600 dark:text-sky-400 dark:group-hover:text-sky-300 sm:text-base md:text-lg"
                >
                    {title}
                </h3>
                {description && (
                    <p
                        className="mt-1 line-clamp-2 text-[12px] text-slate-700 dark:text-slate-300 sm:mt-2 md:text-[16px]"
                    >
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}