import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

export default function BannerCTASection({ auth }) {
    return (
        <div className="mt-32 relative bg-gradient-to-tr from-slate-900 via-indigo-950 to-indigo-900 text-white rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl shadow-indigo-950/20">
            {/* Background Image overlay */}
            <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80" 
                className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-overlay pointer-events-none"
                alt="Background Grid"
            />
            {/* Glow spots inside CTA card */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-2xl text-center md:text-left space-y-4">
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">Get Started Today</span>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                    រួចរាល់ក្នុងការចាប់ផ្តើមដំណើរការសិក្សាជាមួយយើងហើយឬនៅ?
                </h2>
                <p className="text-slate-300 text-xs md:text-sm max-w-lg leading-relaxed">
                    ចុះឈ្មោះគណនីសិក្សាឥឡូវនេះដោយឥតគិតថ្លៃ និងទទួលបានសិទ្ធិចូលរៀនវគ្គសិក្សាដំបូងឥតគិតថ្លៃ។
                </p>
                <div className="pt-2">
                    <Link
                        href={auth.user ? route('dashboard') : route('register')}
                        className="inline-flex items-center gap-2 bg-white text-indigo-950 font-bold text-xs px-6 py-3.5 rounded-xl hover:bg-slate-50 active:scale-[0.98] transition-all shadow-md"
                    >
                        ចុះឈ្មោះគណនីសិក្សា
                        <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
