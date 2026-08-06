import React, { useState, useEffect, useRef } from 'react';
import usePageTitle from '@/utils/usePageTitle';
import { useTranslation } from 'react-i18next';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Check from '@mui/icons-material/Check';
import Certificat1 from '@/assets/images/main_program/ima/ima_certi_1.jpg';
import Certificat2 from '@/assets/images/main_program/ima/imag_certi_2.jpg';
import Child3 from '@/assets/images/main_program/ima/person3.jpg';
import Child4 from '@/assets/images/main_program/ima/person4.jpg';
import Ima_Exam_1 from '@/assets/images/main_program/ima/ima_exam_1.jpg';
import Ima_Exam_2 from '@/assets/images/main_program/ima/ima_exam_2.jpg';
import Ima_Exam_3 from '@/assets/images/main_program/ima/ima_exam_3.jpg';
import Ima_Exam_4 from '@/assets/images/main_program/ima/ima_exam_4.jpg';
import Ima_Exam_5 from '@/assets/images/main_program/ima/ima_exam_5.jpg';
import Ima_Exam_6 from '@/assets/images/main_program/ima/ima_exam_6.jpg';
import ImagePreviewModal from '@/components/ImagePreviewModal';
import SectionHeading from '@/components/SectionHeading';
import ScheduleCard from '@/components/ScheduleCard';

export default function Ima() {
    usePageTitle('កម្មវិធី អភិវឌ្ឍបញ្ញា IMA', 'Intelligent Mental-Arithmetic');
    const { t } = useTranslation();
    const [openCards, setOpenCards] = useState({});
    const [previewImage, setPreviewImage] = useState(null);

    const players = useRef([]);
    const toggleCard = (index) => {
        setOpenCards((prevState) => (prevState[index] ? {} : { [index]: true }));
    };

    const data = [{
        title: t('header.main_program.ima'),
        about: t('contents.sub_program.about_ima'),
        about_detail: t('contents.sub_program.ima_descript1'),
        about_image: [
            { image: Ima_Exam_5 },
            { image: Ima_Exam_2 },
            { image: Ima_Exam_3 },
        ],

        curriculum: t('contents.sub_program.curriculum'),
        curriculum_descript: t('contents.sub_program.ima_descript2'),
        curriculum_list: [
            { title: t('contents.sub_program.foundation'), remark: t('contents.sub_program.remark_1'), color: "bg-[#0181CA]" },
            { title: t('contents.sub_program.basic'), remark: t('contents.sub_program.remark_2'), color: "bg-[#FFB928]" },
            { title: t('contents.sub_program.elementary_a'), remark: t('contents.sub_program.remark_3'), color: "bg-[#FF3B30]" },
            { title: t('contents.sub_program.elementary_b'), remark: t('contents.sub_program.remark_4'), color: "bg-[#08BFD0]" },
            { title: t('contents.sub_program.intermediate_a'), remark: t('contents.sub_program.remark_5'), color: "bg-[#34C759]" },
            { title: t('contents.sub_program.intermediate_b'), remark: t('contents.sub_program.remark_6'), color: "bg-[#3430FF]" },
            { title: t('contents.sub_program.higher_a'), remark: t('contents.sub_program.remark_7'), color: "bg-[#FFB928]" },
            { title: t('contents.sub_program.higher_b'), remark: t('contents.sub_program.remark_8'), color: "bg-[#0181CA]" },
            { title: t('contents.sub_program.higher_c'), remark: t('contents.sub_program.remark_9'), color: "bg-[#34C759]" },
            { title: t('contents.sub_program.advance_a'), remark: t('contents.sub_program.remark_a'), color: "bg-[#3430FF]" },
            { title: t('contents.sub_program.advance_b'), remark: t('contents.sub_program.remark_b'), color: "bg-[#FFB928]" },
            { title: t('contents.sub_program.grand'), remark: t('contents.sub_program.remark_grand'), color: "bg-[#0181CA]" }
        ],

        outcome: t('contents.sub_program.outcome'),
        outcome_descript: t('contents.sub_program.ima_descript3'),
        outcome_image: [
            { image: Ima_Exam_1 },
            { image: Ima_Exam_6 },
            { image: Ima_Exam_4 }
        ],

        term: t('contents.sub_program.term_title'),
        group_i: t('contents.sub_program.group_i'),
        term_g1: [
            { title: t('contents.sub_program.ima_part1'), color: "bg-[#FF3B30] bg-opacity-10 dark:bg-rose-950/40" },
            { title: t('contents.sub_program.ima_part2'), color: "bg-[#08BFD0] bg-opacity-10 dark:bg-cyan-950/40" },
            { title: t('contents.sub_program.ima_part3'), color: "bg-[#3430FF] bg-opacity-10 dark:bg-indigo-950/40" },
        ],
        group_ii: t('contents.sub_program.group_ii'),
        term_g2: [
            { title: t('contents.sub_program.ima_part4'), color: "bg-[#FF3B30] bg-opacity-10 dark:bg-rose-950/40" },
            { title: t('contents.sub_program.ima_part5'), color: "bg-[#08BFD0] bg-opacity-10 dark:bg-cyan-950/40" },
            { title: t('contents.sub_program.ima_part6'), color: "bg-[#3430FF] bg-opacity-10 dark:bg-indigo-950/40" },
        ],

        dayandtime: t('contents.sub_program.dayandtime'),
        dt: [
            { title: t('contents.tuitions.saturday'), color: "border-[#0181CA] dark:border-sky-400" },
            { title: t('contents.sub_program.dt_morning'), color: "border-[#FFB928] dark:border-amber-400" },
            { title: t('contents.sub_program.dt_afternoon'), color: "border-[#FF3B30] dark:border-rose-400" },
        ],

        certificate: t('contents.sub_program.certificate'),
        certificate_image: [
            { image: Certificat1 },
            { image: Child3 },
            { image: Certificat2 },
            { image: Child4 },
        ],
        videos: t('contents.sub_program.action_video'),
        playlist: [
            { video: 'https://www.youtube.com/embed/D4HpQ_CuGjU' },
            { video: 'https://www.youtube.com/embed/9cY-hNCZR2Q' },
            { video: 'https://www.youtube.com/embed/nA32TtJW8QQ' },
            { video: 'https://www.youtube.com/embed/c_fH-DC2BPc' },
            { video: 'https://www.youtube.com/embed/_5N-5PlzAbc' },
            { video: 'https://www.youtube.com/embed/lOvS7rG8TXE' },
            { video: 'https://www.youtube.com/embed/IYEvXv10aEE' },
            { video: 'https://www.youtube.com/embed/X2z95X4OSmk' },
        ]
    }];

    useEffect(() => {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
            data[0].playlist.forEach((_, index) => {
                const player = new window.YT.Player(`youtube-player-${index}`, {
                    events: {
                        onStateChange: (event) => onPlayerStateChange(event, index),
                    },
                });
                players.current[index] = player;
            });
        };

        return () => {
            delete window.onYouTubeIframeAPIReady;
        };
    }, []);

    const onPlayerStateChange = (event, index) => {
        if (event.data === window.YT.PlayerState.PLAYING) {
            players.current.forEach((player, i) => {
                if (i !== index && player && typeof player.pauseVideo === 'function') {
                    player.pauseVideo();
                }
            });
        }
    };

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
                            {/* ---------- VIDEO HIGHLIGHTS ---------- */}
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 mt-3'>
                                <div className='relative w-full rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700/80 bg-black' style={{ paddingBottom: '56.25%' }}>
                                    <iframe
                                        className='absolute top-0 left-0 w-full h-full'
                                        src="https://www.youtube.com/embed/KiYMMnpkD88"
                                        title="IMA Highlight 1"
                                        allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen>
                                    </iframe>
                                </div>
                                <div className='relative w-full rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700/80 bg-black' style={{ paddingBottom: '56.25%' }}>
                                    <iframe
                                        className='absolute top-0 left-0 w-full h-full'
                                        src="https://www.youtube.com/embed/36xeYtmoTiY"
                                        title="IMA Highlight 2"
                                        allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen>
                                    </iframe>
                                </div>
                            </div>

                            {/* ---------- ABOUT ---------- */}
                            <SectionHeading label={item.about} />
                            <div className="mb-8 space-y-4">
                                <div
                                    className="text-[14px] md:text-[15.5px] text-gray-700 dark:text-slate-200 leading-7 text-justify break-words whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{ __html: item.about_detail }}
                                />
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {item.about_image.map((imgItem, imgIdx) => (
                                        <div
                                            key={imgIdx}
                                            className="group relative rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-800"
                                            onClick={() => setPreviewImage(imgItem.image)}
                                        >
                                            <img src={imgItem.image} alt="IMA About Image" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ---------- CURRICULUM ---------- */}
                            <SectionHeading label={item.curriculum} />
                            <div className="mb-8 space-y-4">
                                <div
                                    className="text-[14px] md:text-[15.5px] text-gray-700 dark:text-slate-200 leading-7 text-justify break-words whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{ __html: item.curriculum_descript }}
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                                    {item.curriculum_list.map((sub_item, index_sub) => (
                                        <div key={index_sub} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden shadow-2xs hover:shadow-xs transition-all flex flex-col justify-start">
                                            <div
                                                className={`p-3.5 flex items-center justify-between cursor-pointer ${sub_item.color} bg-opacity-10 dark:bg-opacity-20`}
                                                onClick={() => toggleCard(index_sub)}
                                            >
                                                <div className='flex items-center gap-3'>
                                                    <div className='flex-shrink-0 flex items-center justify-center w-8 h-8 bg-[#BFE2EA] dark:bg-sky-950 rounded-full text-[#0181ca] dark:text-sky-400 font-semibold text-sm'>
                                                        {index_sub + 1}
                                                    </div>
                                                    <h3 className='text-slate-800 dark:text-slate-100 font-medium text-sm md:text-base leading-snug'>
                                                        {sub_item.title}
                                                    </h3>
                                                </div>
                                                <ExpandMoreIcon className={`w-5 h-5 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${openCards[index_sub] ? 'rotate-180' : ''}`} />
                                            </div>
                                            {openCards[index_sub] && (
                                                <div className='p-4 border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 flex-1'>
                                                    <p className='text-[#0181ca] dark:text-sky-300 text-sm leading-relaxed' dangerouslySetInnerHTML={{ __html: sub_item.remark }} />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ---------- OUTCOME ---------- */}
                            <SectionHeading label={item.outcome} />
                            <div className="mb-8 space-y-4">
                                <div
                                    className="text-[14px] md:text-[15.5px] text-gray-700 dark:text-slate-200 leading-7 text-justify break-words whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{ __html: item.outcome_descript }}
                                />
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {item.outcome_image.map((imgItem, imgIdx) => (
                                        <div
                                            key={imgIdx}
                                            className="group relative rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-800"
                                            onClick={() => setPreviewImage(imgItem.image)}
                                        >
                                            <img src={imgItem.image} alt="IMA Outcome Image" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ---------- TERM & SCHEDULE TIMELINE ---------- */}
                            <SectionHeading label={item.term} />
                            <div className="md:flex w-full gap-5 mb-8">
                                {/* Group I */}
                                <div className="w-full md:w-6/12 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6 mb-4 md:mb-0 space-y-4">
                                    <div className="flex items-center gap-2 text-[#0181ca] dark:text-sky-400 pb-3 border-b border-sky-100 dark:border-slate-700 font-semibold text-base">
                                        <CalendarMonthIcon className="!w-5 !h-5 text-sky-500 dark:text-sky-400" />
                                        <span>{item.group_i}</span>
                                    </div>
                                    <div className="relative pl-5 md:pl-6 space-y-4 before:content-[''] before:absolute before:left-[11px] md:before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200 dark:before:bg-sky-800">
                                        <div className="absolute left-[11px] md:left-[15px] top-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                        {item.term_g1.map((g1, g1Idx) => (
                                            <div key={g1Idx} className="relative flex items-center gap-3 md:gap-4 group">
                                                <div className="-ml-5 md:-ml-6 flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0181ca] dark:bg-sky-600 text-white flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm ring-2 ring-sky-100 dark:ring-sky-950 z-10">
                                                    <Check className="!w-3.5 !h-3.5 md:!w-4 md:!h-4 text-white" />
                                                </div>
                                                <div className={`relative flex-1 rounded-lg p-3.5 sm:p-4 border border-slate-200 dark:border-slate-700 group cursor-pointer ${g1.color || 'bg-white dark:bg-slate-800'}`}>
                                                    <div className="flex items-center gap-3">
                                                        <CalendarMonthIcon className="text-sky-500 dark:text-sky-400 shrink-0" style={{ fontSize: '20px' }} />
                                                        <h3 className="text-slate-700 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white font-medium text-sm md:text-base leading-snug">
                                                            {g1.title}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="absolute left-[11px] md:left-[15px] bottom-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                    </div>
                                </div>

                                {/* Group II */}
                                <div className="w-full md:w-6/12 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6 space-y-4">
                                    <div className="flex items-center gap-2 text-[#0181ca] dark:text-sky-400 pb-3 border-b border-sky-100 dark:border-slate-700 font-semibold text-base">
                                        <CalendarMonthIcon className="!w-5 !h-5 text-sky-500 dark:text-sky-400" />
                                        <span>{item.group_ii}</span>
                                    </div>
                                    <div className="relative pl-5 md:pl-6 space-y-4 before:content-[''] before:absolute before:left-[11px] md:before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200 dark:before:bg-sky-800">
                                        <div className="absolute left-[11px] md:left-[15px] top-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                        {item.term_g2.map((g2, g2Idx) => (
                                            <div key={g2Idx} className="relative flex items-center gap-3 md:gap-4 group">
                                                <div className="-ml-5 md:-ml-6 flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#0181ca] dark:bg-sky-600 text-white flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm ring-2 ring-sky-100 dark:ring-sky-950 z-10">
                                                    <Check className="!w-3.5 !h-3.5 md:!w-4 md:!h-4 text-white" />
                                                </div>
                                                <div className={`relative flex-1 rounded-lg p-3.5 sm:p-4 border border-slate-200 dark:border-slate-700 group cursor-pointer ${g2.color || 'bg-white dark:bg-slate-800'}`}>
                                                    <div className="flex items-center gap-3">
                                                        <CalendarMonthIcon className="text-sky-500 dark:text-sky-400 shrink-0" style={{ fontSize: '20px' }} />
                                                        <h3 className="text-slate-700 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white font-medium text-sm md:text-base leading-snug">
                                                            {g2.title}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="absolute left-[11px] md:left-[15px] bottom-0 w-1.5 h-1.5 rounded-full bg-[#0181ca] dark:bg-sky-400 -translate-x-1/2"></div>
                                    </div>
                                </div>
                            </div>

                            {/* ---------- DATE & TIME ---------- */}
                            <SectionHeading label={item.dayandtime} />
                            {/* <div className="mb-8 w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#162038] p-4 shadow-xs md:p-6">
                                <div className="space-y-3">
                                    {item.dt.map((dtItem, dtIdx) => (
                                        dtIdx === 0 ? (
                                            <div key={dtIdx} className="flex items-center gap-2 text-[#0181ca] dark:text-sky-400 pb-3 border-b border-sky-100 dark:border-slate-700">
                                                <span className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950 flex items-center justify-center flex-shrink-0">
                                                    <AccessTimeIcon className="!w-4 !h-4" />
                                                </span>
                                                <h2 className="md:text-lg text-sm font-semibold">{dtItem.title}</h2>
                                            </div>
                                        ) : (
                                            <div key={dtIdx} className={`border-l-4 ${dtItem.color || 'border-[#0181ca] dark:border-sky-400'} pl-4 mb-3 last:mb-0 py-1`}>
                                                <h2 className="md:text-base text-sm text-gray-700 dark:text-slate-200">{dtItem.title}</h2>
                                            </div>
                                        )
                                    ))}
                                </div>
                            </div> */}

                            <div className="mb-8 max-w-2xl">
                                {item.dt && item.dt.length > 0 && (
                                    <ScheduleCard
                                        title={t(item.dt[0]?.title)}
                                        dayLabel="Mon"
                                        sessions={item.dt.slice(1).map(item => t(item.title))}
                                    />
                                )}
                            </div>

                            {/* ---------- CERTIFICATE ---------- */}
                            <SectionHeading label={item.certificate} />
                            <div className="mb-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {item.certificate_image.map((certImg, certIdx) => (
                                        <div
                                            key={certIdx}
                                            className="group relative rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 bg-white dark:bg-slate-800"
                                            onClick={() => setPreviewImage(certImg.image)}
                                        >
                                            <img src={certImg.image} alt="IMA Certification Image" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ---------- VIDEO PLAYLIST ---------- */}
                            <SectionHeading label={item.videos} />
                            <div className="mb-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {item.playlist.map((playItem, playIdx) => (
                                        <div key={playIdx} className="rounded-xl overflow-hidden shadow-xs border border-slate-200 dark:border-slate-700/80 bg-black">
                                            <iframe
                                                id={`youtube-player-${playIdx}`}
                                                className="w-full h-56 object-cover"
                                                src={`${playItem.video}?enablejsapi=1`}
                                                title={`IMA Video ${playIdx + 1}`}
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                                                referrerPolicy="strict-origin-when-cross-origin"
                                                allowFullScreen
                                            />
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
