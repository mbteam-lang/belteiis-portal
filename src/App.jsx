import React, { useState, useEffect } from 'react';
import { Star, ChevronDown, Info, GraduationCap, DollarSign } from 'lucide-react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { languages } from '@/data/languages';
import { setLanguage, getLanguage } from '@/utils/languageService';
import { mainProgramMenu } from '@/data/menu';
import { useTranslation } from 'react-i18next';
import LogoBis from '@/assets/images/logo.png';
import usePageTitle from '@/utils/usePageTitle';
import { isMobile } from 'react-device-detect';

export default function App() {
    usePageTitle('ថ្នាលសិក្សា ប៊ែលធី', 'BELTEI PORTAL');
    const { i18n, t } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

    const currentPath = location.pathname;

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const urlLanguage = params.get('lang');
        let currentLanguage = getLanguage();

        if (urlLanguage && ['en', 'kh'].includes(urlLanguage)) {
            currentLanguage = urlLanguage;
            setLanguage(currentLanguage);
        }

        if (i18n.language !== currentLanguage) {
            i18n.changeLanguage(currentLanguage);
        }

        const selected =
            languages.find((lang) => lang.code === currentLanguage) ||
            languages[0];

        setSelectedLanguage(selected);
    }, [location.search, i18n]);

    const handleLanguageChange = (languageCode) => {
        const selected = languages.find((lang) => lang.code === languageCode);
        if (!selected) return;
        setLanguage(languageCode);
        i18n.changeLanguage(languageCode);
        setSelectedLanguage(selected);

        const params = new URLSearchParams(location.search);
        params.set("lang", languageCode);

        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };

    // Correct route activation checks
    const isHomeActive = currentPath === '/';
    const isAboutActive = currentPath === '/about';
    const isProgramActive = mainProgramMenu.some(item => currentPath === item.link);
    const isTuitionActive = mainProgramMenu.some(item => currentPath === item.tuition);

    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-[#e3f2fd] via-[#f0f4ff] to-[#ffffff]0 font-sans text-slate-700 flex flex-col justify-between p-4 lg:p-6 relative">

            {/* Ambient Background Lights */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300 rounded-full blur-3xl opacity-20 pointer-events-none" />
            <div className="absolute top-1/3 right-10 w-48 h-48 bg-purple-300 rounded-full blur-3xl opacity-20 pointer-events-none" />

            {!isMobile && (
                <header className="relative z-50 flex w-full max-w-7xl mx-auto items-center justify-between bg-white/85 backdrop-blur-xl px-6 py-1.5 rounded-full border border-white/80 shadow-sm mb-5">

                    {/* Brand Logo */}
                    <Link to="/" className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                        <div className="p-1.5 rounded-xl shadow-sm text-white bg-slate-50 border border-slate-100">
                            <img src={LogoBis} alt="BELTEI IS" className="w-7 h-7 object-contain" />
                        </div>
                        <div>
                            <h1 className="text-base font-black text-blue-900 tracking-tight leading-none">BELTEI</h1>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">International School</p>
                        </div>
                    </Link>

                    {/* Navigation Menu */}
                    <nav className="flex items-center gap-6 xl:gap-8 text-sm font-bold">

                        {/* Home Link */}
                        <Link
                            to="/"
                            className={`flex items-center gap-1.5 transition-all duration-200 ${isHomeActive ? 'text-amber-500 scale-105' : 'text-slate-600 hover:text-indigo-600'
                                }`}
                        >
                            <Star className={`w-4 h-4 transition-all duration-200 ${isHomeActive ? 'fill-amber-400 stroke-amber-500' : 'text-slate-400'
                                }`} />
                            <span>{t('header.home')}</span>
                        </Link>

                        {/* About Link */}
                        <Link
                            to="/about"
                            className={`flex items-center gap-1.5 transition-all duration-200 ${isAboutActive ? 'text-amber-500 scale-105' : 'text-slate-600 hover:text-indigo-600'
                                }`}
                        >
                            <Info className={`w-4 h-4 transition-all duration-200 ${isAboutActive ? 'text-amber-500 stroke-[2.5px]' : 'text-slate-400'
                                }`} />
                            <span>{t('header.about')}</span>
                        </Link>

                        {/* Program Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('program')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button
                                className={`flex items-center gap-1.5 transition-all duration-200 py-2 focus:outline-none ${isProgramActive ? 'text-indigo-600 scale-105' : 'text-slate-600 hover:text-indigo-600'
                                    }`}
                            >
                                <GraduationCap className={`w-4 h-4 transition-all duration-200 ${isProgramActive ? 'text-indigo-600 stroke-[2.5px]' : 'text-slate-400'
                                    }`} />
                                <span>{t('header.main_program.program')}</span>
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'program' ? 'rotate-180' : ''
                                    } ${isProgramActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                            </button>

                            {/* Dropdown Card */}
                            {activeDropdown === 'program' && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-52 z-50">
                                    <div className="bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                                        {mainProgramMenu.map((item, index) => {
                                            const isSubItemActive = currentPath === item.link;
                                            return (
                                                <Link
                                                    key={index}
                                                    to={item.link}
                                                    className={`block px-4 py-2.5 transition-colors ${isSubItemActive ? 'bg-amber-50 text-amber-600 font-bold' : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-600'
                                                        }`}
                                                >
                                                    <span className="text-xs">
                                                        {t(item.titleKey)}
                                                    </span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Tuition Fee Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('tuition')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button
                                className={`flex items-center gap-1.5 transition-all duration-200 py-2 focus:outline-none ${isTuitionActive ? 'text-indigo-600 scale-105' : 'text-slate-600 hover:text-indigo-600'
                                    }`}
                            >
                                <DollarSign className={`w-4 h-4 transition-all duration-200 ${isTuitionActive ? 'text-indigo-600 stroke-[2.5px]' : 'text-slate-400'
                                    }`} />
                                <span>{t('header.tuition_fee')}</span>
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'tuition' ? 'rotate-180' : ''
                                    } ${isTuitionActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                            </button>

                            {/* Dropdown Card */}
                            {activeDropdown === 'tuition' && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-52 z-50">
                                    <div className="bg-white/95 backdrop-blur-md border border-slate-100 rounded-2xl shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                                        {mainProgramMenu.map((item, index) => {
                                            const isSubTuitionActive = currentPath === item.tuition;
                                            return (
                                                <Link
                                                    key={index}
                                                    to={item.tuition}
                                                    className={`block px-4 py-2.5 transition-colors ${isSubTuitionActive ? 'bg-amber-50 text-amber-600 font-bold' : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-600'
                                                        }`}
                                                >
                                                    <span className="text-xs">
                                                        {t(item.titleKey)}
                                                    </span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Language Selector */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="relative group">
                            <button className="bg-white hover:bg-slate-50 text-slate-700 font-bold px-4 py-2 rounded-full border border-slate-200/80 shadow-sm transition-all flex items-center gap-2 text-xs sm:text-sm focus:outline-none">
                                <span className="text-base leading-none">{selectedLanguage?.country_code}</span>
                                <span className="hidden sm:inline">{selectedLanguage?.name}</span>
                                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
                            </button>

                            <div className="absolute right-0 top-full pt-1.5 w-36 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-150 z-50">
                                <div className="bg-white border border-slate-100 rounded-2xl shadow-xl py-1.5 overflow-hidden">
                                    {languages.map((language) => (
                                        <button
                                            key={language.id}
                                            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors text-left"
                                            onClick={() => handleLanguageChange(language.code)}
                                        >
                                            <span className="text-base">{language.country_code}</span> {language.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </header>
            )}

            {/* Main Content Area */}
            <main className="flex-1 w-full relative z-10">
                <Outlet />
            </main>
        </div>
    );
}