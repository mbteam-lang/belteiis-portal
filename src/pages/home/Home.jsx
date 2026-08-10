import React from "react";
import usePageTitle from '@/utils/usePageTitle';
import HeroSection from '@/components/home/HeroSection';
import TopFeatures from '@/components/home/TopFeatures';
import WhoWeAre from '@/components/home/WhoWeAre';
import MainPrograms from '@/components/home/MainPrograms';
import CtaBanner from '@/components/home/CtaBanner';
import HomeFooter from '@/components/home/HomeFooter';

export default function Home() {
    usePageTitle('សាលាប៊ែលធី អន្តរជាតិ', 'BELTEI International School');

    return (
        <div className="min-h-screen w-full bg-[#F8FAFC] dark:bg-[#17181A] text-slate-800 dark:text-slate-100 relative flex flex-col justify-between selection:bg-blue-500 selection:text-white font-sans overflow-hidden transition-colors duration-300">
            {/* HERO BANNER */}
            <HeroSection />

            {/* FLOATING FEATURE BAR */}
            <TopFeatures />

            {/* WHO WE ARE SECTION */}
            <WhoWeAre />

            {/* MAIN PROGRAMS GRID */}
            <MainPrograms />

            {/* CTA BANNER */}
            <CtaBanner />

            {/* FOOTER */}
            <HomeFooter />
        </div>
    );
}