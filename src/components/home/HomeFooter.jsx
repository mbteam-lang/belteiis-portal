import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, Send } from 'lucide-react';

export default function HomeFooter() {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e172a] mt-8 py-8 px-4 sm:px-6 relative z-10 transition-colors">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-sky-950/60 text-blue-500 dark:text-sky-400 border border-transparent dark:border-sky-800/30">
                        <GraduationCap size={20} />
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="font-semibold text-slate-800 dark:text-slate-100 text-sm">សាលាប៊ែលធី អន្តរជាតិ</span>
                        <span className="text-[11px] text-slate-400 dark:text-slate-400">BELTEI International School • ISO 9001:2015</span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6">
                    <a href="mailto:info@beltei.edu.kh" className="flex items-center gap-2 hover:text-blue-500 dark:hover:text-sky-400 transition">
                        <Mail size={14} className="text-blue-500 dark:text-sky-400" />
                        <span>info@beltei.edu.kh</span>
                    </a>

                    <a href="tel:+85523999999" className="flex items-center gap-2 hover:text-blue-500 dark:hover:text-sky-400 transition">
                        <Phone size={14} className="text-blue-500 dark:text-sky-400" />
                        <span>+855 23 999 999</span>
                    </a>

                    <a href="https://t.me/belteigroups" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 dark:bg-sky-950/60 border border-blue-100 dark:border-sky-800/40 text-blue-600 dark:text-sky-400 rounded-lg hover:bg-blue-100 dark:hover:bg-sky-900/60 font-semibold transition">
                        <Send size={12} />
                        <span>Telegram</span>
                    </a>

                    <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300 font-medium border-l border-slate-200 dark:border-slate-700 pl-4">
                        <Link to="/term_bis" className="hover:text-blue-500 dark:hover:text-sky-400 transition">លក្ខខណ្ឌប្រើប្រាស់</Link>
                        <Link to="/esl-tuition" className="hover:text-blue-500 dark:hover:text-sky-400 transition">ថ្លៃសិក្សា</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
