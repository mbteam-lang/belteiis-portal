import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { mainPrograms } from '@/data/programs';

export default function MainPrograms() {
    return (
        <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 relative z-10">
            <div className="flex flex-col items-center text-center gap-2 mb-10">
                <span className="text-xs font-extrabold tracking-widest text-blue-500 uppercase bg-blue-50 px-3.5 py-1 rounded-full">
                    MAIN PROGRAMS
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    កម្មវិធីសិក្សាចម្បង • Our Core Courses
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mainPrograms.map((prog) => (
                    <div 
                        key={prog.id}
                        className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group relative"
                    >
                        <div className="p-5 flex flex-col gap-4">
                            <div className="relative w-full h-44 rounded-xl overflow-hidden bg-blue-50/50 p-2 flex items-center justify-center">
                                <img 
                                    src={prog.image} 
                                    alt={prog.title}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" 
                                />
                                <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-500 text-white shadow-xs">
                                    {prog.badge}
                                </span>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-500 transition-colors">
                                    {prog.title}
                                </h3>
                                <p className="text-xs font-semibold text-blue-500 mb-1.5">
                                    {prog.titleEn}
                                </p>
                                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                    {prog.desc}
                                </p>
                            </div>
                        </div>

                        <div className="px-5 py-3.5 bg-blue-50/50 border-t border-blue-100 flex items-center justify-between text-xs font-bold text-blue-600 relative">
                            <span>ចូលមើលកម្មវិធី</span>
                            <div className="w-7 h-7 rounded-full bg-white shadow-xs flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <ChevronRight size={14} />
                            </div>
                            <Link to={prog.link} className="absolute inset-0" aria-label={prog.title} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
