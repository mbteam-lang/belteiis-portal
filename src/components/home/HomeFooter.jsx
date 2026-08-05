import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, Send } from 'lucide-react';

export default function HomeFooter() {
    return (
        <footer className="border-t border-slate-200 bg-white mt-8 py-8 px-4 sm:px-6 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-500">
                        <GraduationCap size={20} />
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="font-bold text-slate-800 text-sm">សាលាប៊ែលធី អន្តរជាតិ</span>
                        <span className="text-[11px] text-slate-400">BELTEI International School • ISO 9001:2015</span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6">
                    <a href="mailto:info@beltei.edu.kh" className="flex items-center gap-2 hover:text-blue-500 transition">
                        <Mail size={14} className="text-blue-500" />
                        <span>info@beltei.edu.kh</span>
                    </a>

                    <a href="tel:+85523999999" className="flex items-center gap-2 hover:text-blue-500 transition">
                        <Phone size={14} className="text-blue-500" />
                        <span>+855 23 999 999</span>
                    </a>

                    <a href="https://t.me/belteigroups" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 text-blue-600 rounded-lg hover:bg-blue-100 font-semibold transition">
                        <Send size={12} />
                        <span>Telegram</span>
                    </a>

                    <div className="flex items-center gap-4 text-slate-600 font-medium border-l border-slate-200 pl-4">
                        <Link to="/term_bis" className="hover:text-blue-500 transition">លក្ខខណ្ឌប្រើប្រាស់</Link>
                        <Link to="/esl-tuition" className="hover:text-blue-500 transition">ថ្លៃសិក្សា</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
