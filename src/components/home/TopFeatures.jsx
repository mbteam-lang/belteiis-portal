import React from 'react';
import { BookOpen, Video, Users, Award } from 'lucide-react';

export default function TopFeatures() {
    const topFeatures = [
        {
            icon: BookOpen,
            title: 'Online Course',
            titleKh: 'វគ្គសិក្សាអនឡាញ',
            desc: 'Nisi etiam nec tellus praesent pharetra dis.'
        },
        {
            icon: Video,
            title: 'Live Webinar',
            titleKh: 'ថ្នាក់សិក្សាផ្ទាល់',
            desc: 'Nisi etiam nec tellus praesent pharetra dis.'
        },
        {
            icon: Users,
            title: 'Career Mentoring',
            titleKh: 'ការតម្រង់ទិសការងារ',
            desc: 'Nisi etiam nec tellus praesent pharetra dis.'
        },
        {
            icon: Award,
            title: 'Certification',
            titleKh: 'វិញ្ញាបនបត្រផ្លូវការ',
            desc: 'Nisi etiam nec tellus praesent pharetra dis.'
        }
    ];

    return (
        <section className="-mt-8 sm:-mt-12 max-w-6xl w-full mx-auto px-4 relative z-20">
            <div className="bg-white dark:bg-[#162038] rounded-2xl sm:rounded-3xl shadow-xl dark:shadow-slate-950/60 border border-slate-100 dark:border-slate-700/80 p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {topFeatures.map((feat, idx) => {
                    const IconComp = feat.icon;
                    return (
                        <div key={idx} className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-sky-950/60 text-blue-500 dark:text-sky-400 flex items-center justify-center flex-shrink-0 shadow-xs border border-transparent dark:border-sky-800/30">
                                <IconComp size={22} />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                                    {feat.title}
                                </h4>
                                <p className="text-[11px] text-slate-400 dark:text-slate-400 mt-1 line-clamp-1">
                                    {feat.desc}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
