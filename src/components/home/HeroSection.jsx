import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 lg:pt-6 relative z-10">
            <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-blue-500 text-white overflow-hidden p-6 sm:p-10 lg:p-14 shadow-2xl shadow-blue-500/25">
                
                {/* Background Organic Vector Circles & Dashed Pattern */}
                <div className="absolute -left-16 -top-16 w-96 h-96 bg-white/15 rounded-full blur-3xl pointer-events-none animate-blob-1" />
                <div className="absolute -right-20 -bottom-20 w-[480px] h-[480px] bg-cyan-300/20 rounded-full blur-3xl pointer-events-none animate-blob-2" />
                <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-300/15 rounded-full blur-2xl pointer-events-none animate-blob-3" />
                
                {/* Dashed Vector Arc Lines */}
                <svg className="absolute right-0 top-0 w-full h-full pointer-events-none opacity-20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M400 50C600 50 800 200 900 400" stroke="white" strokeWidth="3" strokeDasharray="8 8" />
                    <circle cx="850" cy="150" r="180" stroke="white" strokeWidth="2" strokeDasharray="6 6" />
                </svg>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                    
                    {/* Hero Left Text Column */}
                    <div className="lg:col-span-7 flex flex-col items-start gap-5 text-left">
                        
                        {/* Pill Badge */}
                        <div className="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-extrabold px-4 py-1.5 rounded-full tracking-wider uppercase">
                            #WE ARE BEST FOR LEARNER • ថ្នាលអប់រំប៊ែលធី
                        </div>

                        {/* Main Title */}
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-snug text-white">
                            សាលាប៊ែលធី អន្តរជាតិ
                        </h1>

                        {/* Subtitle Description */}
                        <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                            ស្វែងរកកម្មវិធីសិក្សាដែលស័ក្តិសមសម្រាប់អ្នក ទទួលបានការបណ្តុះបណ្តាលពីគ្រូដែលមានបទពិសោធន៍ និងទទួលសញ្ញាបត្រទទួលស្គាល់ផ្លូវការ។
                        </p>

                        {/* Discover Button */}
                        <div className="pt-2">
                            <Link
                                to="/esl"
                                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold text-sm px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg active:scale-95"
                            >
                                <span>Discover More</span>
                                <ArrowRight size={18} />
                            </Link>
                        </div>

                    </div>

                    {/* Hero Right Student Photo */}
                    <div className="lg:col-span-5 relative flex justify-center">
                        <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 group bg-blue-600">
                            <img
                                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=900"
                                alt="Students with laptop"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent" />
                            
                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                <div className="bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg text-slate-800 text-xs font-bold shadow-md">
                                    🎓 BELTEI International School
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
