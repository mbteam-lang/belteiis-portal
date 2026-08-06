import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Check from '@mui/icons-material/Check';
import Cover from '@/assets/images/main_program/test_center/1.jpg';
import Cover1 from '@/assets/images/main_program/test_center/cover1.jpg';
import Cover2 from '@/assets/images/main_program/test_center/cover2.jpg';
import Cetificat from '@/assets/images/main_program/test_center/certificate.png';
import ImagePreviewModal from '@/components/ImagePreviewModal';
import SectionHeading from '@/components/SectionHeading';
import ScheduleCard from '@/components/ScheduleCard';

export default function Test_Center() {
    usePageTitle('ថ្នាក់ត្រៀមប្រឡងតេស្តអន្តរជាតិ', 'Internation Preparation Courses');
    const { t } = useTranslation();
    const [previewImage, setPreviewImage] = useState(null);

    const data = [
        {
            title: t('header.main_program.test'),
            term_title: t('contents.sub_program.term_title'),            
            dayandtime: t('contents.sub_program.dayandtime'),
            certificate: t('contents.sub_program.certificate'),
            description: t('contents.sub_program.itpc_description'),
            title_mon_fri: t('contents.sub_program.dt_mon_fri'), 
            title_sat_sun: t('contents.sub_program.dt_sat_sun'),
            albums: [
                { image: Cetificat },
                { image: Cover1 },
                { image: Cover },
                { image: Cover2 },
            ],
            terms: [
                { title: t('contents.sub_program.term_itpc_feb_may'), color: "bg-[#FF3B30] bg-opacity-10 dark:bg-rose-950/40" },
                { title: t('contents.sub_program.term_itpc_may_aug'), color: "bg-[#08BFD0] bg-opacity-10 dark:bg-cyan-950/40" },
                { title: t('contents.sub_program.term_itpc_aug_nov'), color: "bg-[#3430FF] bg-opacity-10 dark:bg-indigo-950/40" },
                { title: t('contents.sub_program.term_itpc_nov_feb'), color: "bg-[#FFB928] bg-opacity-10 dark:bg-amber-950/40" },
            ],
        },
    ];

    return (
        <section className='w-full max-w-7xl m-auto md:px-5 px-0 relative select-none'>
            {data.map((item, index) => (
                <div key={index} className='mb-2'>
                    <div className='text-left text-sm text-gray-800 dark:text-slate-200 leading-6'>
                        {/* Header */}
                        <div className='mb-2 border-b border-sky-100 dark:border-slate-800 bg-gradient-to-l from-sky-50 via-white to-blue-50 dark:from-slate-900 dark:via-[#162038] dark:to-slate-900 rounded-lg'>
                            <div className='mx-auto flex flex-row items-center justify-between gap-3 px-4 py-5 md:px-8 md:py-6'>
                                <div className='flex min-w-0 items-center gap-3'>
                                    <h1 className='line-clamp-2 text-lg font-semibold tracking-tight text-[#0181ca] dark:text-sky-400 md:text-2xl'>
                                        {item.title}
                                    </h1>
                                </div>
                            </div>
                        </div>

                        <div className="px-1 md:px-5">
                            {/* ---------- DESCRIPTION ---------- */}
                            <div className="mb-8 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                <div className="flex items-center gap-2 mb-3 text-[#0181ca] dark:text-sky-400">
                                    <MenuBookIcon className="!w-5 !h-5" />
                                    <h2 className="font-semibold text-base md:text-lg">{t('contents.sub_program.description') || 'Description'}</h2>
                                </div>
                                <div
                                    className="text-[14px] md:text-[15.5px] text-gray-700 dark:text-slate-200 leading-7 text-justify break-words whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{ __html: item.description }}
                                />
                            </div>

                            {/* ---------- TERMS TIMELINE ---------- */}
                            <SectionHeading label={item.term_title} />
                            <div className="mb-8 w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                <div className="relative pl-5 md:pl-6 space-y-4 md:space-y-5 before:content-[''] before:absolute before:left-[11px] md:before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200 dark:before:bg-sky-800">
                                    <div className="absolute left-[11px] md:left-[15px] top-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                    {item.terms.map((term, termIdx) => (
                                        <div key={termIdx} className="relative flex items-center gap-3 md:gap-4 group">
                                            <div className="-ml-5 md:-ml-6 flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0181ca] dark:bg-sky-600 text-white flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm ring-2 ring-sky-100 dark:ring-sky-950 z-10">
                                                <Check className="!w-3.5 !h-3.5 md:!w-4 md:!h-4 text-white" />
                                            </div>
                                            <div className={`relative flex-1 rounded-lg p-4 sm:p-5 border border-slate-200 dark:border-slate-700 group cursor-pointer ${term.color || 'bg-white dark:bg-slate-800'}`}>
                                                <div className="flex items-center gap-3">
                                                    <CalendarMonthIcon
                                                        className="text-sky-500 dark:text-sky-400 shrink-0"
                                                        style={{ fontSize: '22px' }}
                                                    />
                                                    <h3 className="text-slate-700 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white font-medium text-sm md:text-base leading-snug transition-colors duration-150">
                                                        {term.title}
                                                    </h3>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="absolute left-[11px] md:left-[15px] bottom-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                </div>
                            </div>

                            {/* ---------- DATE & TIME ---------- */}
                            <SectionHeading label={item.dayandtime} />
                            <div className="md:flex w-full gap-5 mb-8">
                                {/* Monday - Friday Schedule Card */}
                                <ScheduleCard
                                    title={item.title_mon_fri}
                                    className="w-full md:w-1/2 mb-4 md:mb-0"
                                    sessions={[
                                        { title: t('contents.sub_program.morning'), time: "8:00 AM - 10:30 AM", color: "sky" },
                                        { title: t('contents.sub_program.afternoon'), time: "2:00 PM - 4:30 PM", color: "amber" },
                                        { title: t('contents.sub_program.evening'), time: "5:30 PM - 7:30 PM", color: "red" },
                                    ]}
                                />

                                {/* Saturday - Sunday Schedule Card */}
                                <ScheduleCard
                                    title={item.title_sat_sun}
                                    className="w-full md:w-1/2"
                                    sessions={[
                                    {
                                        title: t('contents.sub_program.itpc_saturday'),
                                        time: "",
                                        color: "sky",
                                    },
                                    {
                                        title: t('contents.sub_program.itpc_sunday'),
                                        time: "",
                                        color: "amber",
                                    },
                                    ]}
                                />
                                </div>

                            {/* ---------- CERTIFICATE ---------- */}
                            <SectionHeading label={item.certificate} />
                            <div className="">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {item.albums.map((item, albumIdx) => (
                                        <div
                                            key={albumIdx}
                                            className="group relative rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-800"
                                            onClick={() => setPreviewImage(item.image)}
                                        >
                                            <img src={item.image} alt="Certification Image" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            <div className='h-10'></div>

            <ImagePreviewModal
                image={previewImage}
                onClose={() => setPreviewImage(null)}
            />
        </section>
    );
}
