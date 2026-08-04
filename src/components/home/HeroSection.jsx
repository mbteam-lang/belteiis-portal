import { Link } from '@inertiajs/react';
import { Sparkles, ArrowRight, Award, Users, Play } from 'lucide-react';

export default function HeroSection({ auth }) {
    return (
        <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                {/* Pill Tag */}
                <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    <Sparkles size={12} className="animate-pulse" />
                    វេទិកាសិក្សាឌីជីថលជំនាន់ថ្មី ២០២៦
                </div>

                <h1 className="text-3xl md:text-5xl font-black text-gray-600 tracking-tight leading-[1.25]">
                    ពង្រឹងចំណេះដឹង និងជំនាញ
                    <span className="block text-4xl mt-2 py-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 bg-clip-text text-transparent">
                        គ្រប់ពេលវេលា គ្រប់ទីកន្លែង
                    </span>
                </h1>

                <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                    ស្វែងរកវគ្គសិក្សាដែលស័ក្តិសមសម្រាប់អ្នក ទទួលបានការបណ្តុះបណ្តាលដោយផ្ទាល់ពីអ្នកជំនាញ និងទទួលបានវិញ្ញាបនបត្របញ្ជាក់ការសិក្សាភ្លាមៗ។
                </p>

                {/* CTA Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="flex items-center justify-center gap-2 bg-slate-900 text-white font-semibold text-sm px-7 py-4 rounded-xl hover:bg-slate-800 active:scale-[0.98] transition-all shadow-lg shadow-slate-950/10"
                        >
                            ទៅកាន់ថ្នាក់រៀនរបស់អ្នក
                            <ArrowRight size={16} />
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={route('register')}
                                className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold text-sm px-7 py-4 rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-600/20"
                            >
                                ចាប់ផ្តើមសិក្សាឥឡូវនេះ
                                <ArrowRight size={16} />
                            </Link>
                            <Link
                                href={route('login')}
                                className="flex items-center justify-center bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-sm px-7 py-4 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-all"
                            >
                                ស្វែងយល់បន្ថែម
                            </Link>
                        </>
                    )}
                </div>

                {/* Short Stats list */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/70 max-w-md mx-auto lg:mx-0">
                    <div>
                        <div className="text-2xl font-black text-slate-900">12+</div>
                        <div className="text-xs font-medium text-slate-400 mt-1">វគ្គសិក្សាសកម្ម</div>
                    </div>
                    <div>
                        <div className="text-2xl font-black text-slate-900">1.5K+</div>
                        <div className="text-xs font-medium text-slate-400 mt-1">សិស្សានុសិស្ស</div>
                    </div>
                    <div>
                        <div className="text-2xl font-black text-slate-900">98%</div>
                        <div className="text-xs font-medium text-slate-400 mt-1">ភាពពេញចិត្ត</div>
                    </div>
                </div>
            </div>

            {/* Hero Image Illustration / Right Side Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="relative w-full max-w-sm aspect-square rounded-3xl p-6 shadow-2xl shadow-indigo-600/10 rotate-1 sm:rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
                    {/* Background Image */}
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                        alt="Students studying"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-indigo-900/70 to-indigo-950/20" />
                    {/* Floating glass element */}
                    <div className="absolute -top-6 -left-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/40 flex items-center gap-3 animate-bounce [animation-duration:3s]">
                        <div className="bg-emerald-500 text-white p-2 rounded-xl">
                            <Award size={18} />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-slate-800">ស្វែងរកវគ្គសិក្សា</div>
                            <div className="text-[10px] text-slate-400">ទទួលបានវិញ្ញាបនបត្រ</div>
                        </div>
                    </div>

                    <div className="absolute -bottom-6 -right-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/40 flex items-center gap-3">
                        <div className="bg-indigo-600 text-white p-2 rounded-xl">
                            <Users size={18} />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-slate-800">1,500 +</div>
                            <div className="text-[10px] text-slate-400">សិស្សកំពុងសិក្សា</div>
                        </div>
                    </div>

                    {/* Content inner */}
                    <div className="h-full w-full flex flex-col justify-between text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] tracking-wider uppercase bg-white/20 px-2.5 py-1 rounded-full font-bold">LMS Dashboard</span>
                            <Sparkles size={16} className="text-indigo-200" />
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <div className="h-2.5 w-16 bg-white/30 rounded-full" />
                                <div className="h-4 w-32 bg-white rounded-full" />
                            </div>

                            {/* Mock Video Component */}
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20 flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                                    <Play size={16} fill="white" className="text-white ml-0.5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="h-2 w-12 bg-white/40 rounded-full" />
                                    <div className="h-3 w-28 bg-white/80 rounded-full mt-1.5" />
                                </div>
                                <span className="text-[10px] text-white/60 font-mono">12:35</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
