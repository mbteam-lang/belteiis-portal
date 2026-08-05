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

export default function EslDetail() {
    const { id } = useParams();
    const { t } = useTranslation();
    const [previewImage, setPreviewImage] = useState(null);

    return (
        <section className='w-full max-w-7xl m-auto md:px-5 px-0 relative select-none'>
            {eslDetails.map((mainItem, index) => {
                const filteredDetails = mainItem.details.filter(d => d.id === parseInt(id));
                if (filteredDetails.length === 0) return null;
                return (
                    <div key={index} className='mb-2'>
                        {filteredDetails.map((subItem, index) => (
                            <div key={index} className='text-left text-sm text-gray-800 leading-6'>
                                {/* Header */}
                                <div className='mb-2 border-b border-sky-100 bg-gradient-to-l from-sky-50 via-white to-blue-50'>
                                    <div className='mx-auto flex flex-row items-center justify-between gap-3 px-4 py-5 md:px-8 md:py-6'>
                                        <div className='flex min-w-0 items-center gap-3'>
                                            
                                            <h1 className='line-clamp-2 text-lg font-bold tracking-tight text-[#0181ca] md:text-2xl'>
                                                {t(subItem.title)}
                                            </h1>
                                        </div>

                                        {/* <span className='inline-flex shrink-0 items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#0181ca] shadow-sm md:px-3 md:py-1.5 md:text-[10px]'>
                                            <span className='h-1.5 w-1.5 rounded-full bg-[#0181ca]' />
                                            {t(mainItem.term_title)}
                                        </span> */}
                                    </div>
                                </div>

                                <div className="px-1 md:px-5">
                                    {/* ---------- VIDEO EMBED ---------- */}
                                    {subItem.video && (
                                        <div className='m-auto flex justify-center items-center mb-6 mt-3'>
                                            <div className='relative w-full rounded-xl overflow-hidden shadow-sm border border-slate-200' style={{ paddingBottom: '56.25%' }}>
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
                                    <div className="mb-8 rounded-xl border border-slate-200 bg-gray-50 to-sky-50 p-4 shadow-xs md:p-6">
                                        <div className="flex items-center gap-2 mb-3 text-[#0181ca]">
                                            <MenuBookIcon className="!w-5 !h-5" />
                                            <h2 className="font-semibold text-base md:text-lg">{t('description') || 'Description'}</h2>
                                        </div>
                                        <div
                                            className="text-[14px] md:text-[15.5px] text-gray-700 leading-7 text-justify break-words whitespace-pre-wrap"
                                            dangerouslySetInnerHTML={{ __html: t(subItem.description) }}
                                        />
                                    </div>

                                    {/* ---------- SUBJECT / TERMS TIMELINE ---------- */}
                                    <SectionHeading label={t(mainItem.term_title)} />
                                    <div className="mb-8 w-full rounded-xl border border-slate-200 bg-gray-50 p-4 shadow-xs md:p-6">
                                        <div className="relative pl-5 md:pl-6 space-y-4 md:space-y-5 before:content-[''] before:absolute before:left-[11px] md:before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200">

                                            <div className="absolute left-[11px] md:left-[15px] top-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] -translate-x-1/2"></div>

                                            {subItem.terms.map((term, i) => (
                                                <div key={i} className="relative flex items-center gap-3 md:gap-4 group">
                                                    <div className="-ml-5 md:-ml-6 flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0181ca] text-white flex items-center justify-center border-2 border-white shadow-sm ring-2 ring-sky-100 z-10 ">
                                                        <Check className="!w-3.5 !h-3.5 md:!w-4 md:!h-4 text-white" />
                                                    </div>
                                                    <div className={`relative flex-1 rounded-lg p-4 sm:p-5 border border-slate-200 group cursor-pointer ${term.color || 'bg-white'}`}>
                                                        <div className="flex items-center gap-3">
                                                            <CalendarMonthIcon
                                                                className="text-sky-500 shrink-0"
                                                                style={{ fontSize: '22px' }}
                                                            />
                                                            <h3 className="text-slate-700 group-hover:text-slate-900 font-medium text-sm md:text-base leading-snug transition-colors duration-150">
                                                                {t(term.title)}
                                                            </h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}

                                            <div className="absolute left-[11px] md:left-[15px] bottom-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] -translate-x-1/2"></div>
                                        </div>
                                    </div>

                                    {/* ---------- DATE & TIME ---------- */}
                                    <SectionHeading label={t(mainItem.dayandtime)} />
                                    <div className="md:flex w-full gap-5 mb-8">
                                        {subItem.dt_full && subItem.dt_full.length > 0 && (
                                            <div className="w-full rounded-xl border border-slate-200 bg-gray-50 p-4 shadow-xs md:p-6">
                                                {subItem.dt_full.map((item, i) => (
                                                    i === 0 ? (
                                                        <div key={i} className="flex items-center gap-2 text-[#0181ca] mb-4 pb-3 border-b border-sky-100">
                                                            <span className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                                                                <AccessTimeIcon className="!w-4 !h-4" />
                                                            </span>
                                                            <h2 className="md:text-lg text-sm font-semibold">{t(item.title)}</h2>
                                                        </div>
                                                    ) : (
                                                        <div key={i} className="border-l-4 border-[#0181ca]/70 pl-4 mb-3 last:mb-0 py-1">
                                                            <h2 className="md:text-base text-sm text-gray-700">{t(item.title)}</h2>
                                                        </div>
                                                    )
                                                ))}
                                            </div>
                                        )}

                                        {subItem.dt_part && subItem.dt_part.length > 0 && (
                                            <div className="w-full rounded-xl border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-4 shadow-sm">
                                                {subItem.dt_part.map((item, i) => (
                                                    i === 0 ? (
                                                        <div key={i} className="flex items-center gap-2 text-[#0181ca] mb-4 pb-3 border-b border-sky-100">
                                                            <span className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0">
                                                                <AccessTimeIcon className="!w-4 !h-4" />
                                                            </span>
                                                            <h2 className="md:text-lg text-sm font-semibold">{t(item.title)}</h2>
                                                        </div>
                                                    ) : (
                                                        <div key={i} className="border-l-4 border-[#0181ca]/70 pl-4 mb-3 last:mb-0 py-1">
                                                            <h2 className="md:text-base text-sm text-gray-700">{t(item.title)}</h2>
                                                        </div>
                                                    )
                                                ))}
                                            </div>
                                        )}

                                        {subItem.dt && subItem.dt.length > 0 && (
                                            <div className="w-full rounded-xl border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-4 shadow-sm">
                                                {subItem.dt.map((item, i) => (
                                                    i === 0 ? (
                                                        <div key={i} className="flex items-center gap-2 text-[#0181ca] mb-4 pb-3 border-b border-sky-100">
                                                            <span className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0">
                                                                <AccessTimeIcon className="!w-4 !h-4" />
                                                            </span>
                                                            <h2 className="md:text-lg text-sm font-semibold">{t(item.title)}</h2>
                                                        </div>
                                                    ) : (
                                                        <div key={i} className="border-l-4 border-[#0181ca]/70 pl-4 mb-3 last:mb-0 py-1">
                                                            <h2 className="md:text-base text-sm text-gray-700">{t(item.title)}</h2>
                                                        </div>
                                                    )
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* ---------- CERTIFICATE ---------- */}
                                    <SectionHeading label={t(mainItem.certificate)} />
                                    <div className="">
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                            {subItem.albums.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className="group relative rounded-lg overflow-hidden border border-gray-200 cursor-pointer shadow-xs hover:shadow-md transition-all duration-300"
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