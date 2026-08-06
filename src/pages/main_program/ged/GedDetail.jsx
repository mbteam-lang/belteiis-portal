import React, { useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { gedDetails } from '@/data/ged';
import ImagePreviewModal from '@/components/ImagePreviewModal';
import SectionHeading from '@/components/SectionHeading';

export default function GedDetail() {
    const { id } = useParams();
    const { t } = useTranslation();
    const [previewImage, setPreviewImage] = useState(null);

    return (
        <section className='w-full max-w-7xl m-auto md:px-5 px-0 relative select-none'>
            {gedDetails.map((mainItem, index) => {
                const filteredDetails = mainItem.details.filter(d => d.id === parseInt(id));
                if (filteredDetails.length === 0) return null;
                return (
                    <div key={index} className='mb-2'>
                        {filteredDetails.map((subItem, subIndex) => (
                            <div key={subIndex} className='text-left text-sm text-gray-800 dark:text-slate-200 leading-6'>
                                {/* Header */}
                                <div className='mb-2 border-b border-sky-100 dark:border-slate-800 bg-gradient-to-l from-sky-50 via-white to-blue-50 dark:from-slate-900 dark:via-[#162038] dark:to-slate-900 rounded-lg'>
                                    <div className='mx-auto flex flex-row items-center justify-between gap-3 px-4 py-5 md:px-8 md:py-6'>
                                        <div className='flex min-w-0 items-center gap-3'>
                                            <h1 className='line-clamp-2 text-lg font-bold tracking-tight text-[#0181ca] dark:text-sky-400 md:text-2xl'>
                                                {t(subItem.title)}
                                            </h1>
                                        </div>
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
                                            <h2 className="font-semibold text-base md:text-lg">{t('description') || 'Description'}</h2>
                                        </div>
                                        <div
                                            className="text-[14px] md:text-[15.5px] text-gray-700 dark:text-slate-200 leading-7 text-justify break-words whitespace-pre-wrap"
                                            dangerouslySetInnerHTML={{ __html: t(subItem.description) }}
                                        />
                                    </div>

                                    {/* ---------- CURRICULUM / SUBJECTS ---------- */}
                                    <SectionHeading label={t(mainItem.curriculum)} />
                                    <div className="mb-8 w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4'>
                                            {subItem.subjects && subItem.subjects.map((subject, sIdx) => {
                                                const IconComponent = subject.icon;
                                                return (
                                                    <div key={sIdx} className={`flex items-center gap-3.5 p-3.5 ${subject.color || 'bg-white dark:bg-slate-800'} border border-slate-200 dark:border-slate-700 rounded-lg border-l-4 border-l-[#0181ca] dark:border-l-sky-400 shadow-2xs hover:shadow-xs transition-all`}>
                                                        <div className='flex-shrink-0 flex items-center justify-center w-10 h-10 bg-[#BFE2EA] dark:bg-sky-950 rounded-full'>
                                                            <div className='w-8 h-8 bg-[#0181ca] dark:bg-sky-600 rounded-full flex justify-center items-center text-white'>
                                                                {IconComponent && <IconComponent className="!w-4 !h-4" />}
                                                            </div>
                                                        </div>
                                                        <h3 className='text-[#0181ca] dark:text-sky-400 font-semibold text-sm md:text-base leading-snug'>
                                                            {t(subject.title)}
                                                        </h3>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* ---------- DATE & TIME ---------- */}
                                    <SectionHeading label={t(mainItem.dayandtime)} />
                                    <div className="md:flex w-full gap-5 mb-8">
                                        <div className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                            {subItem.dt && subItem.dt.map((item, i) => (
                                                i === 0 ? (
                                                    <div key={i} className="flex items-center gap-2 text-[#0181ca] dark:text-sky-400 mb-4 pb-3 border-b border-sky-100 dark:border-slate-700">
                                                        <span className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950 flex items-center justify-center flex-shrink-0">
                                                            <AccessTimeIcon className="!w-4 !h-4" />
                                                        </span>
                                                        <h2 className="md:text-lg text-sm font-semibold">{t(item.title)}</h2>
                                                    </div>
                                                ) : (
                                                    <div key={i} className={`border-l-4 ${item.color || 'border-[#0181ca]/70 dark:border-sky-400/70'} pl-4 mb-3 last:mb-0 py-1`}>
                                                        <h2 className="md:text-base text-sm text-gray-700 dark:text-slate-200">{t(item.title)}</h2>
                                                    </div>
                                                )
                                            ))}
                                        </div>
                                    </div>

                                    {/* ---------- CERTIFICATE ---------- */}
                                    <SectionHeading label={t(mainItem.certificate)} />
                                    <div className="">
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {subItem.albums && subItem.albums.map((item, aIdx) => (
                                                <div
                                                    key={aIdx}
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
                );
            })}
            <div className='h-10'></div>

            <ImagePreviewModal
                image={previewImage}
                onClose={() => setPreviewImage(null)}
            />
        </section>
    );
}
