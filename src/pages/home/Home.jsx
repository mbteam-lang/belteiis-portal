import React from "react";
import { Link } from 'react-router-dom';
import { 
    ArrowRight, 
    Sparkles, 
    Play, 
    Users, 
    GraduationCap, 
    Mail, 
    Phone, 
    Send,
    BookOpen,
    Clock,
    Award,
    Video,
    CheckCircle2,
    Globe,
    ChevronRight
} from 'lucide-react';
import usePageTitle from '@/utils/usePageTitle';

// Program Thumbnail Images
import GedThumb from '@/assets/images/main_program/ged/g1_g6.png';
import EslThumb from '@/assets/images/main_program/esl/Lvl1_Lvl6.png';
import CslThumb from '@/assets/images/main_program/csl/csl_yn_certi.jpg';
import EcslThumb from '@/assets/images/main_program/csl/csl_pre_certi.jpg';
import ImaThumb from '@/assets/images/main_program/ima/ima_exam_5.jpg';
import ItpcThumb from '@/assets/images/main_program/esl/Lvl7_Lvl12.png';

export default function Home() {
    usePageTitle('សាលាប៊ែលធី អន្តរជាតិ', 'BELTEI International School');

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

    const programs = [
        {
            id: 'ged',
            title: 'ចំណេះទូទៅ',
            titleEn: 'General Education (GED)',
            desc: 'ថ្នាក់បឋមសិក្សា ដល់ វិទ្យាល័យ (ថ្នាក់ទី១ - ១២) ស្របតាមកម្មវិធីក្រសួងអប់រំ យុវជន និងកីឡា',
            image: GedThumb,
            link: '/ged',
            badge: 'ថ្នាក់ទី ១-១២'
        },
        {
            id: 'esl',
            title: 'ភាសាអង់គ្លេសទូទៅ',
            titleEn: 'ESL Program',
            desc: 'ថ្នាក់ត្រៀម ដល់ កម្រិតទី១២ ផ្ដោតលើជំនាញ ស្ដាប់ និយាយ អាន និងសរសេរ ជាមួយគ្រូជនជាតិបរទេស',
            image: EslThumb,
            link: '/esl',
            badge: 'Preschool - Level 12'
        },
        {
            id: 'csl',
            title: 'ភាសាចិនទូទៅ',
            titleEn: 'CSL Program',
            desc: 'ថ្នាក់ត្រៀម កុមារ និងមនុស្សពេញវ័យ បណ្ដុះបណ្ដាលអក្សរចិន សំឡេង និងការសន្ទនាផ្ទាល់',
            image: CslThumb,
            link: '/csl',
            badge: 'Preschool - Level 12'
        },
        {
            id: 'ecsl',
            title: 'ភាសាអង់គ្លេស-ចិន',
            titleEn: 'ECSL Program',
            desc: 'កម្មវិធីសិក្សាទ្វេភាសា អង់គ្លេស និងចិន រួមបញ្ចូលគ្នា សម្រាប់កុមារ និងយុវជន',
            image: EcslThumb,
            link: '/ecsl',
            badge: 'Starter - Level 12'
        },
        {
            id: 'ima',
            title: 'អភិវឌ្ឍបញ្ញា IMA',
            titleEn: 'Intelligent Mental-Arithmetic',
            desc: 'កម្មវិធីគណនាលឿន និងបណ្ដុះបណ្ដាលខួរក្បាលផ្នែកខាងស្តាំ សម្រាប់កុមារតូច',
            image: ImaThumb,
            link: '/ima',
            badge: '12 កម្រិតសិក្សា'
        },
        {
            id: 'itpc',
            title: 'ថ្នាក់ត្រៀមតេស្តអន្តរជាតិ',
            titleEn: 'Test Preparation (ITPC)',
            desc: 'ថ្នាក់ត្រៀមប្រឡងអាហារូបករណ៍ និងតេស្តអន្តរជាតិ TOEFL, IELTS, GRE និង JFT',
            image: ItpcThumb,
            link: '/itpc',
            badge: 'TOEFL & IELTS'
        }
    ];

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
        <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-800 relative flex flex-col justify-between selection:bg-blue-500 selection:text-white font-sans overflow-hidden">
            
            {/* MAIN HERO SECTION (MAIN COLOR: BLUE-500) */}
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

            {/* FLOATING FEATURE BAR (OVERLAPPING CARDS) */}
            <section className="-mt-8 sm:-mt-12 max-w-6xl w-full mx-auto px-4 relative z-20">
                <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {topFeatures.map((feat, idx) => {
                        const IconComp = feat.icon;
                        return (
                            <div key={idx} className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-slate-50 transition">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0 shadow-xs">
                                    <IconComp size={22} />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-sm font-bold text-slate-800 leading-tight">
                                        {feat.title}
                                    </h4>
                                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                                        {feat.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* WHO WE ARE SECTION */}
            <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-16 lg:py-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    {/* Left Column: Student Image & Active Member Badge */}
                    <div className="lg:col-span-5 relative flex justify-center">
                        <div className="relative w-full max-w-md">
                            
                            {/* Student Photo */}
                            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                                <img
                                    src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800"
                                    alt="Student sitting with laptop"
                                    className="w-full h-auto object-cover"
                                />
                            </div>

                            {/* Floating Active Member Circle Badge (Top Left Overlay) */}
                            <div className="absolute -top-6 -left-4 sm:-top-8 sm:-left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-blue-500 text-white flex flex-col items-center justify-center shadow-xl border-4 border-white animate-bounce [animation-duration:4s]">
                                <span className="text-xl sm:text-2xl font-black leading-none">1k+</span>
                                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider mt-0.5 text-blue-100 text-center px-1">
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
                        <span className="text-xs font-extrabold tracking-widest text-blue-500 uppercase bg-blue-50 px-3.5 py-1 rounded-full">
                            WHO WE ARE
                        </span>

                        {/* Title */}
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-snug">
                            ការសិក្សាជាមូលដ្ឋាននៃភាពជោគជ័យ និងការអភិវឌ្ឍសង្គម
                        </h2>

                        {/* Paragraph */}
                        <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
                            សាលាប៊ែលធី អន្តរជាតិ ផ្ដល់សេវាកម្មអប់រំប្រកបដោយគុណភាពខ្ពស់ ស្របតាមស្តង់ដារជាតិ និងអន្តរជាតិ ដើម្បីបណ្ដុះបណ្ដាលសិស្សានុសិស្សឲ្យមានចំណេះដឹង សមត្ថភាព និងសីលធម៌ខ្ពស់។
                        </p>

                        {/* Feature List Items */}
                        <div className="flex flex-col gap-5 w-full pt-2">
                            {whoWeAreItems.map((item, idx) => {
                                const IconComp = item.icon;
                                return (
                                    <div key={idx} className="flex items-start gap-4 p-3 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-blue-200 transition">
                                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <IconComp size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-slate-800">
                                                {item.title} <span className="text-xs font-normal text-slate-400">({item.titleKh})</span>
                                            </h4>
                                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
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

            {/* ACADEMIC PROGRAMS GRID */}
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
                    {programs.map((prog) => (
                        <div 
                            key={prog.id}
                            className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group"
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

                            <div className="px-5 py-3.5 bg-blue-50/50 border-t border-blue-100 flex items-center justify-between text-xs font-bold text-blue-600">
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

            {/* CTA BANNER */}
            <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 relative z-10">
                <div className="relative rounded-3xl bg-blue-500 p-8 sm:p-12 text-white overflow-hidden shadow-xl shadow-blue-500/20">
                    <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
                        <div className="space-y-2">
                            <h2 className="text-2xl sm:text-3xl font-black">
                                ត្រៀមខ្លួនសម្រាប់អនាគតដ៏ភ្លឺស្វាងជាមួយ ប៊ែលធី!
                            </h2>
                            <p className="text-sm text-blue-100 max-w-xl">
                                ទទួលចុះឈ្មោះសិស្សជារៀងរាល់ថ្ងៃ ទាំងថ្នាក់ពេញម៉ោង និងថ្នាក់ភាគម៉ោង
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link
                                to="/esl-tuition"
                                className="bg-white text-blue-600 font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-blue-50 transition shadow-md"
                            >
                                តារាងថ្លៃសិក្សា
                            </Link>
                            <a
                                href="tel:+85523999999"
                                className="bg-blue-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-blue-700 border border-white/20 transition"
                            >
                                ទំនាក់ទំនងសាកសួរ
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER SECTION */}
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

        </div>
    );
}