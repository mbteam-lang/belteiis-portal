import React from 'react';
import { BookOpen, Sparkles, Award } from 'lucide-react';

export default function WhoWeAre() {
    const whoWeAreItems = [
        {
            icon: BookOpen,
            title: 'Online Courses',
            titleKh: 'វគ្គសិក្សាអនឡាញសម្បូរបែប',
            desc: 'Proin sodales feugiat odio curabitur lobortis pretium fringilla eu leo vulputate massa.'
        },
        {
            icon: Sparkles,
            title: 'Upgrade Personal Skill',
            titleKh: 'ពង្រឹងសមត្ថភាពផ្ទាល់ខ្លួន',
            desc: 'Proin sodales feugiat odio curabitur lobortis pretium fringilla eu leo vulputate massa.'
        },
        {
            icon: Award,
            title: 'Certifications',
            titleKh: 'ទទួលស្គាល់សញ្ញាបត្រផ្លូវការ',
            desc: 'Proin sodales feugiat odio curabitur lobortis pretium fringilla eu leo vulputate massa.'
        }
    ];

    return (
        <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-16 lg:py-24 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                
                {/* Left Column: Student Image & Active Member Badge */}
                <div className="lg:col-span-5 relative flex justify-center">
                    <div className="relative w-full max-w-md">
                        
                        {/* Student Photo */}
                        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                            <img
                                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800"
                                alt="Student sitting with laptop"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Floating Active Member Circle Badge */}
                        <div className="absolute -top-6 -left-4 sm:-top-8 sm:-left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-blue-500 dark:bg-sky-600 text-white flex flex-col items-center justify-center shadow-xl border-4 border-white dark:border-slate-800 animate-bounce [animation-duration:4s]">
                            <span className="text-xl sm:text-2xl font-black leading-none">1k+</span>
                            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider mt-0.5 text-blue-100 text-center px-1">
                                Member Active
                            </span>
                        </div>

                        {/* Background Mesh Outlines */}
                        <div className="absolute -bottom-8 -right-8 w-40 h-40 pointer-events-none opacity-20 bg-blue-500 rounded-2xl blur-3xl -z-10" />

                    </div>
                </div>

                {/* Right Column: Information & Feature List */}
                <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
                    
                    {/* Section Label */}
                    <span className="text-xs font-semibold tracking-widest text-blue-500 dark:text-sky-400 uppercase bg-blue-50 dark:bg-sky-950/60 px-3.5 py-1 rounded-full border border-transparent dark:border-sky-800/40">
                        WHO WE ARE
                    </span>

                    {/* Title */}
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-snug">
                        ការសិក្សាជាមូលដ្ឋាននៃភាពជោគជ័យ និងការអភិវឌ្ឍសង្គម
                    </h2>

                    {/* Paragraph */}
                    <p className="text-slate-500 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                        សាលាប៊ែលធី អន្តរជាតិ ផ្ដល់សេវាកម្មអប់រំប្រកបដោយគុណភាពខ្ពស់ ស្របតាមស្តង់ដារជាតិ និងអន្តរជាតិ ដើម្បីបណ្ដុះបណ្ដាលសិស្សានុសិស្សឲ្យមានចំណេះដឹង សមត្ថភាព និងសីលធម៌ខ្ពស់។
                    </p>

                    {/* Feature List Items */}
                    <div className="flex flex-col gap-5 w-full pt-2">
                        {whoWeAreItems.map((item, idx) => {
                            const IconComp = item.icon;
                            return (
                                <div key={idx} className="flex items-start gap-4 p-3 rounded-2xl bg-white dark:bg-[#162038] border border-slate-100 dark:border-slate-700/80 shadow-sm hover:border-blue-200 dark:hover:border-sky-500 transition">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-sky-950/60 text-blue-500 dark:text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5 border border-transparent dark:border-sky-800/30">
                                        <IconComp size={22} />
                                    </div>
                                    <div>
                                        <h4 className="text-base font-semibold text-slate-800 dark:text-slate-100">
                                            {item.title} <span className="text-xs font-normal text-slate-400 dark:text-slate-400">({item.titleKh})</span>
                                        </h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>

            </div>
        </section>
    );
}
