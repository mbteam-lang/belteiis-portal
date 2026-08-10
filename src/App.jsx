import React, { useState, useEffect } from 'react';
import { Star, ChevronDown, Info, GraduationCap, DollarSign, Sun, Moon } from 'lucide-react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { languages } from '@/data/languages';
import { setLanguage, getLanguage } from '@/utils/languageService';
import { getTheme, setTheme, toggleTheme } from '@/utils/themeService';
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
    const [currentTheme, setCurrentTheme] = useState(getTheme());

    const currentPath = location.pathname;

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const urlLanguage = params.get('lang');
        const urlTheme = params.get('theme');
        let langVal = getLanguage();

        if (urlLanguage && ['en', 'kh'].includes(urlLanguage)) {
            langVal = urlLanguage;
            setLanguage(langVal);
        }

        if (i18n.language !== langVal) {
            i18n.changeLanguage(langVal);
        }

        const selected =
            languages.find((lang) => lang.code === langVal) ||
            languages[0];

        setSelectedLanguage(selected);

        // Theme initialization and URL sync
        let initialTheme = getTheme();
        if (urlTheme && ['light', 'dark'].includes(urlTheme)) {
            initialTheme = urlTheme;
        }
        setTheme(initialTheme);
        setCurrentTheme(initialTheme);

        // Listen for mobile webview or custom events
        const handleThemeChanged = (e) => {
            if (e.detail?.theme) {
                setCurrentTheme(e.detail.theme);
            }
        };

        const handlePostMessage = (event) => {
            if (event.data && event.data.type === 'SET_THEME' && ['light', 'dark'].includes(event.data.theme)) {
                setTheme(event.data.theme);
                setCurrentTheme(event.data.theme);
            }
        };

        window.addEventListener('themeChanged', handleThemeChanged);
        window.addEventListener('message', handlePostMessage);

        return () => {
            window.removeEventListener('themeChanged', handleThemeChanged);
            window.removeEventListener('message', handlePostMessage);
        };
    }, [location.search, i18n]);

    const handleThemeToggle = () => {
        const nextTheme = toggleTheme();
        setCurrentTheme(nextTheme);

        const params = new URLSearchParams(location.search);
        params.set("theme", nextTheme);
        navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    };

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
        <div className="min-h-screen w-full bg-[#f8f8f8] dark:bg-[#17181A] font-sans text-slate-700 dark:text-slate-200 flex flex-col justify-between p-2 lg:p-6 relative transition-colors duration-300">

            {/* Ambient Background Lights */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300 dark:bg-blue-900 rounded-full blur-3xl opacity-20 dark:opacity-30 pointer-events-none" />
            <div className="absolute top-1/3 right-10 w-48 h-48 bg-purple-300 dark:bg-purple-900 rounded-full blur-3xl opacity-20 dark:opacity-30 pointer-events-none" />

            {!isMobile && (
                <header className="relative z-50 flex w-full max-w-7xl mx-auto items-center justify-between bg-white/85 dark:bg-[#162038]/90 backdrop-blur-xl px-6 py-1.5 rounded-full border border-white/80 dark:border-slate-700/80 shadow-sm mb-5">

                    {/* Brand Logo */}
                    <Link to="/" className="flex items-center gap-2 sm:gap-3 cursor-pointer">
                        <div className="p-1.5 rounded-xl shadow-sm text-white bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                            <img src={LogoBis} alt="BELTEI IS" className="w-7 h-7 object-contain" />
                        </div>
                        <div>
                            <h1 className="text-base font-black text-blue-900 dark:text-sky-400 tracking-tight leading-none">BELTEI</h1>
                            <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-400 uppercase tracking-widest mt-0.5">International School</p>
                        </div>
                    </Link>

                    {/* Navigation Menu */}
                    <nav className="flex items-center gap-6 xl:gap-8 text-sm font-semibold">

                        {/* Home Link */}
                        <Link
                            to="/"
                            className={`flex items-center gap-1.5 transition-all duration-200 ${isHomeActive ? 'text-amber-500 scale-105' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-400'
                                }`}
                        >
                            <Star className={`w-4 h-4 transition-all duration-200 ${isHomeActive ? 'fill-amber-400 stroke-amber-500' : 'text-slate-400'
                                }`} />
                            <span>{t('header.home')}</span>
                        </Link>

                        {/* About Link */}
                        <Link
                            to="/about"
                            className={`flex items-center gap-1.5 transition-all duration-200 ${isAboutActive ? 'text-amber-500 scale-105' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-400'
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
                                className={`flex items-center gap-1.5 transition-all duration-200 py-2 focus:outline-none ${isProgramActive ? 'text-indigo-600 dark:text-sky-400 scale-105' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-400'
                                    }`}
                            >
                                <GraduationCap className={`w-4 h-4 transition-all duration-200 ${isProgramActive ? 'text-indigo-600 dark:text-sky-400 stroke-[2.5px]' : 'text-slate-400'
                                    }`} />
                                <span>{t('header.main_program.program')}</span>
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'program' ? 'rotate-180' : ''
                                    } ${isProgramActive ? 'text-indigo-600 dark:text-sky-400' : 'text-slate-400'}`} />
                            </button>

                            {/* Dropdown Card */}
                            {activeDropdown === 'program' && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-52 z-50">
                                    <div className="bg-white/95 dark:bg-[#162038]/95 backdrop-blur-md border border-slate-100 dark:border-slate-700 rounded-2xl shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                                        {mainProgramMenu.map((item, index) => {
                                            const isSubItemActive = currentPath === item.link;
                                            return (
                                                <Link
                                                    key={index}
                                                    to={item.link}
                                                    className={`block px-4 py-2.5 transition-colors ${isSubItemActive ? 'bg-amber-50 dark:bg-slate-800 text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-sky-400'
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
                                className={`flex items-center gap-1.5 transition-all duration-200 py-2 focus:outline-none ${isTuitionActive ? 'text-indigo-600 dark:text-sky-400 scale-105' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-sky-400'
                                    }`}
                            >
                                <DollarSign className={`w-4 h-4 transition-all duration-200 ${isTuitionActive ? 'text-indigo-600 dark:text-sky-400 stroke-[2.5px]' : 'text-slate-400'
                                    }`} />
                                <span>{t('header.tuition_fee')}</span>
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'tuition' ? 'rotate-180' : ''
                                    } ${isTuitionActive ? 'text-indigo-600 dark:text-sky-400' : 'text-slate-400'}`} />
                            </button>

                            {/* Dropdown Card */}
                            {activeDropdown === 'tuition' && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-52 z-50">
                                    <div className="bg-white/95 dark:bg-[#162038]/95 backdrop-blur-md border border-slate-100 dark:border-slate-700 rounded-2xl shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                                        {mainProgramMenu.map((item, index) => {
                                            const isSubTuitionActive = currentPath === item.tuition;
                                            return (
                                                <Link
                                                    key={index}
                                                    to={item.tuition}
                                                    className={`block px-4 py-2.5 transition-colors ${isSubTuitionActive ? 'bg-amber-50 dark:bg-slate-800 text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-sky-400'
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

                    {/* Theme & Language Selector */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Theme Toggle Button */}
                        <button
                            onClick={handleThemeToggle}
                            title={currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                            aria-label="Toggle Theme"
                            className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold p-2 sm:px-3 sm:py-2 rounded-full border border-slate-200/80 dark:border-slate-700 shadow-sm transition-all flex items-center gap-1.5 text-xs sm:text-sm focus:outline-none"
                        >
                            {currentTheme === 'dark' ? (
                                <>
                                    <Sun className="w-4 h-4 text-amber-400 fill-amber-400" />
                                    <span className="hidden md:inline text-xs font-semibold text-amber-400">Light</span>
                                </>
                            ) : (
                                <>
                                    <Moon className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                                    <span className="hidden md:inline text-xs font-semibold text-indigo-600">Dark</span>
                                </>
                            )}
                        </button>

                        {/* Language Selector */}
                        <div className="relative group">
                            <button className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-full border border-slate-200/80 dark:border-slate-700 shadow-sm transition-all flex items-center gap-2 text-xs sm:text-sm focus:outline-none">
                                <span className="text-base leading-none">{selectedLanguage?.country_code}</span>
                                <span className="hidden sm:inline">{selectedLanguage?.name}</span>
                                <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-300 group-hover:rotate-180 transition-transform duration-200" />
                            </button>

                            <div className="absolute right-0 top-full pt-1.5 w-36 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-150 z-50">
                                <div className="bg-white dark:bg-[#162038] border border-slate-100 dark:border-slate-700 rounded-2xl shadow-xl py-1.5 overflow-hidden">
                                    {languages.map((language) => (
                                        <button
                                            key={language.id}
                                            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-sky-400 transition-colors text-left"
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
            <main className="flex-1 w-full relative z-10 dark:bg-[#17181A]">
                <Outlet />
            </main>
        </div>
    );
}