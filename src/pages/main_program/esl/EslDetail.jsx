import React, { useState } from 'react';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SchoolIcon from '@mui/icons-material/School';
import Check from '@mui/icons-material/Check';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { eslDetails } from '@/data/esl';
import ImagePreviewModal from '@/components/ImagePreviewModal';
import SectionHeading from '@/components/SectionHeading';
import ScheduleCard from '@/components/ScheduleCard';

export default function EslDetail() {
    const { id } = useParams();
    const { t } = useTranslation();
    const [previewImage, setPreviewImage] = useState(null);

    return (
        <section className='relative mx-auto w-full max-w-7xl px-0 md:px-5 select-none'>
            {eslDetails.map((mainItem, index) => {
                const filteredDetails = mainItem.details.filter(d => d.id === parseInt(id));
                if (filteredDetails.length === 0) return null;
                return (
                    <div key={index} className='mb-2'>
                        {filteredDetails.map((subItem, index) => (
                            <div key={index} className='text-left text-sm text-gray-800 dark:text-slate-200 leading-6'>
                                {/* Header */}
                                <div className='mb-2 border-b border-sky-100 dark:border-slate-800 bg-gradient-to-r from-sky-50 via-white to-blue-50 dark:from-slate-900 dark:via-[#162038] dark:to-slate-900 rounded-lg'>
                                    <div className='mx-auto flex items-center gap-3 px-4 py-4 md:px-8 md:py-5'>
                                        <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0181ca] dark:bg-sky-600 text-white shadow-sm md:h-12 md:w-12'>
                                            <SchoolIcon className='!h-5 !w-5 md:!h-6 md:!w-6' />
                                        </div>

                                        <h1 className='line-clamp-2 min-w-0 flex-1 text-base font-semibold leading-snug tracking-tight text-[#0181ca] dark:text-sky-400 sm:text-lg md:text-2xl'>
                                            {t(subItem.title)}
                                        </h1>
                                    </div>
                                </div>

                                <div className="px-1 md:px-5">
                                    {/* ---------- VIDEO EMBED ---------- */}
                                    {subItem.video && (
                                        <div className='m-auto flex justify-center items-center mb-6 mt-3'>
                                            <div className='relative w-full rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700/80 bg-black' style={{ paddingBottom: '56.25%' }}>
                                                <iframe
                                                    className='absolute top-0 left-0 w-full h-full'
                                                    src={subItem.video}
                                                    title={t(subItem.title)}
                                                    allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    referrerPolicy="strict-origin-when-cross-origin"
                                                    allowFullScreen>
                                                </iframe>
                                            </div>
                                        </div>
                                    )}

                                    {/* ---------- DESCRIPTION ---------- */}
                                    <div className="mb-8 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                        <div className="flex items-center gap-2 mb-3 text-[#0181ca] dark:text-sky-400">
                                            <MenuBookIcon className="!w-5 !h-5" />
                                            <h2 className="font-semibold text-base md:text-lg">{t('contents.sub_program.description')}</h2>
                                        </div>
                                        <div
                                            className="text-[14px] md:text-[15.5px] text-gray-700 dark:text-slate-200 leading-7 text-justify break-words whitespace-pre-wrap"
                                            dangerouslySetInnerHTML={{ __html: t(subItem.description) }}
                                        />
                                    </div>

                                    {/* ---------- SUBJECT / TERMS TIMELINE ---------- */}
                                    <SectionHeading label={t(mainItem.term_title)} />
                                    <div className="mb-8 w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                        <div className="relative pl-5 md:pl-6 space-y-4 md:space-y-5 before:content-[''] before:absolute before:left-[11px] md:before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200 dark:before:bg-sky-800">

                                            <div className="absolute left-[11px] md:left-[15px] top-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>

                                            {subItem.terms.map((term, i) => (
                                                <div key={i} className="relative flex items-center gap-3 md:gap-4 group">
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
                                                                {t(term.title)}
                                                            </h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}

                                            <div className="absolute left-[11px] md:left-[15px] bottom-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                        </div>
                                    </div>

                                    {/* ---------- DATE & TIME ---------- */}
                                    <SectionHeading label={t(mainItem.dayandtime)} />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                        {subItem.dt_full && subItem.dt_full.length > 0 && (
                                            <ScheduleCard
                                                title={`${t('contents.sub_program.els_full_time')} (${t(subItem.dt_full[0]?.title)})`}
                                                dayLabel="Mon"
                                                sessions={subItem.dt_full.slice(1).map(item => t(item.title))}
                                            />
                                        )}
                                        {subItem.dt_part && subItem.dt_part.length > 0 && (
                                            <ScheduleCard
                                                title={`${t('contents.sub_program.els_part_time')} (${t(subItem.dt_part[0]?.title)})`}
                                                dayLabel="Mon"
                                                sessions={subItem.dt_part.slice(1).map(item => t(item.title))}
                                            />
                                        )}
                                        {subItem.dt && subItem.dt.length > 0 && (
                                            <ScheduleCard
                                                title={t(subItem.dt[0]?.title)}
                                                dayLabel="Mon"
                                                sessions={subItem.dt.slice(1).map(item => t(item.title))}
                                            />
                                        )}
                                    </div>

                                    {/* ---------- CERTIFICATE ---------- */}
                                    <SectionHeading label={t(mainItem.certificate)} />
                                    <div className="">
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {subItem.albums.map((item, index) => (
                                                <div
                                                    key={index}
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
                        ))}
                    </div>
                )
            })}
            <div className='h-10'></div>

            <ImagePreviewModal
                image={previewImage}
                onClose={() => setPreviewImage(null)}
            />
        </section>
    )
}