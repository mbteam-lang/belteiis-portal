import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function EcslTuition() {
    usePageTitle('អង់គ្លេស-ចិន', 'ECSL Program');
    const { t } = useTranslation();

    return (
        <section className='max-w-7xl w-full m-auto md:px-5 px-0 select-none'>
            {/* Header Title */}
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0369a1] flex justify-center items-center text-center rounded-t-lg sm:rounded-none font-semibold text-base md:text-xl'>
                <h1 className='text-white text-center font-semibold mx-auto'>{t('header.tuition_fee')} <br /> 学费</h1>
            </div>

            {/* Main Combined Tuition Table */}
            <div className="overflow-x-auto w-full mt-4">
                <table className="table-fixed w-full border-collapse border border-gray-400 dark:border-slate-700 text-center min-w-[340px] bg-white dark:bg-[#162038]">
                    <thead className="border border-gray-400 dark:border-slate-700">
                        <tr>
                            <th colSpan={2} rowSpan={2} className="w-[30%] border border-gray-400 dark:border-slate-700 bg-[#FDB913] dark:bg-[#966b04] text-[#002060] dark:text-amber-100 font-semibold p-1 sm:p-2 text-center align-middle">
                                <div className="flex flex-col items-center justify-center gap-0.5">
                                    <div className="text-[11px] sm:text-xs md:text-sm">{t('contents.sub_program.standardized_levels')}</div>
                                    <div className="text-[10px] sm:text-xs md:text-xs font-simfang">标准等级</div>
                                </div>
                            </th>
                            <th colSpan={2} className="w-[35%] border border-gray-400 dark:border-slate-700 bg-[#BDD7EE] dark:bg-[#0f2e4a] text-[#002060] dark:text-sky-100 font-semibold p-1 sm:p-2 text-xs sm:text-sm md:text-base text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div>{t('contents.tuitions.esl')}</div>
                                    <div><span className="font-simfang">英文</span></div>
                                </div>
                            </th>
                            <th colSpan={2} className="w-[35%] border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#382613] text-[#002060] dark:text-amber-100 font-semibold p-1 sm:p-2 text-xs sm:text-sm md:text-base text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div>{t('contents.tuitions.csl')}</div>
                                    <div><span className="font-simfang">中文</span></div>
                                </div>
                            </th>
                        </tr>
                        <tr>
                            <th className="w-[17.5%] border border-gray-400 dark:border-slate-700 bg-[#BDD7EE] dark:bg-[#0f2e4a] text-[#002060] dark:text-sky-100 font-semibold p-1 text-[10px] sm:text-xs md:text-sm text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div>{t('contents.tuitions.3month')}</div>
                                    <div><span className="font-simfang">三个月</span></div>
                                </div>
                            </th>
                            <th className="w-[17.5%] border border-gray-400 dark:border-slate-700 bg-[#BDD7EE] dark:bg-[#0f2e4a] text-[#002060] dark:text-sky-100 font-semibold p-1 text-[10px] sm:text-xs md:text-sm text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div>{t('contents.tuitions.6month')}</div>
                                    <div><span className="font-simfang">六个月</span></div>
                                </div>
                            </th>
                            <th className="w-[17.5%] border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#382613] text-[#002060] dark:text-amber-100 font-semibold p-1 text-[10px] sm:text-xs md:text-sm text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div>{t('contents.tuitions.3month')}</div>
                                    <div><span className="font-simfang">三个月</span> </div>
                                </div>
                            </th>
                            <th className="w-[17.5%] border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#382613] text-[#002060] dark:text-amber-100 font-semibold p-1 text-[10px] sm:text-xs md:text-sm text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div>{t('contents.tuitions.6month')}</div>
                                    <div><span className="font-simfang">六个月</span> </div>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Group 1: Starter & Preschool (8 rows) */}
                        <tr>
                            {/* <td rowSpan={8} className="w-[12%] border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#002060] dark:text-slate-200 font-semibold text-center align-middle p-1 text-[10px] sm:text-xs">
                                <div className="[writing-mode:vertical-lr] rotate-180 inline-block leading-tight my-auto">
                                    <span className="font-simfang">幼儿班及少儿班</span><br />
                                    {t('contents.tuitions.starter_preschool')}
                                </div>
                            </td> */}
                            <td rowSpan={8}
                                className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#002060] dark:text-slate-200 font-semibold text-center text-[10px] sm:text-xs"
                            >
                                <div className="h-full flex items-center justify-center">
                                    <div
                                        className="leading-tight whitespace-nowrap [writing-mode:vertical-rl] [text-orientation:sideways] rotate-180"
                                    >
                                        {t('contents.tuitions.starter_preschool')}
                                        <br />
                                        <span className="font-simfang">幼儿班及少儿班</span>
                                    </div>
                                </div>
                            </td>
                            <td className="w-[18%] border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Starter 1</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 120</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 225</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 120</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 225</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Starter 2</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 120</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 225</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 120</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 225</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Pre 1</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 135</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 250</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 135</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 250</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Pre 2</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 135</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 250</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 135</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 250</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Pre 3</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 135</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 250</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 135</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 250</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Pre 4</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 140</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 275</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 140</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 275</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Pre 5</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 140</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 275</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 140</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 275</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Pre 6</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 140</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 275</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 140</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 275</td>
                        </tr>

                        {/* Group 2: Younger Learners (6 rows) */}
                        <tr>
                            <td rowSpan={6}
                                className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#002060] dark:text-slate-200 font-semibold text-center text-[10px] sm:text-xs"
                            >
                                <div className="h-full flex items-center justify-center">
                                    <div
                                        className="leading-tight whitespace-nowrap [writing-mode:vertical-rl] [text-orientation:sideways] rotate-180"
                                    >
                                        {t('contents.tuitions.young_learner')}
                                        <br />
                                        <span className="font-simfang">少年班</span>
                                    </div>
                                </div>
                            </td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 1</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 160</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 300</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 160</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 300</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 2</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 160</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 300</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 160</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 300</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 3</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 160</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 300</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 160</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 300</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 4</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 170</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 325</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 170</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 325</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 5</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 170</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 325</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 170</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 325</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 6</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 170</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 325</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 170</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 325</td>
                        </tr>

                        {/* Group 3: Adult Learners (6 rows) */}
                        <tr>
                            <td rowSpan={6}
                                className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#002060] dark:text-slate-200 font-semibold text-center text-[10px] sm:text-xs"
                            >
                                <div className="h-full flex items-center justify-center">
                                    <div
                                        className="leading-tight whitespace-nowrap [writing-mode:vertical-rl] [text-orientation:sideways] rotate-180"
                                    >
                                        {t('contents.tuitions.adult_learner')}
                                        <br />
                                        <span className="font-simfang">青年班</span>
                                    </div>
                                </div>
                            </td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 7</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 185</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 350</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 185</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 350</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 8</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 185</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 350</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 185</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 350</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 9</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 185</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 350</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 185</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 350</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 10</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 195</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 375</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 195</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 375</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 11</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 195</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 375</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 195</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 375</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] text-[#E00000] dark:text-red-400 font-semibold text-xs sm:text-sm md:text-base p-1 sm:p-1.5">Level 12</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 195</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#D9E1F2] dark:bg-[#1b2b48] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 375</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 195</td>
                            <td className="border border-gray-400 dark:border-slate-700 bg-[#FCE4D6] dark:bg-[#2d1c23] text-[#002060] dark:text-slate-200 text-xs sm:text-sm md:text-base p-1 sm:p-1.5">$ 375</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Date / Schedule Section */}
            <div className="overflow-x-auto w-full mt-4">
                <table className="table-fixed w-full border-collapse border border-gray-400 dark:border-slate-700 text-center min-w-[340px] bg-white dark:bg-[#162038]">
                    <thead className="border border-gray-400 dark:border-slate-700">
                        <tr>
                            <th className="w-1/3 border border-gray-400 dark:border-slate-700 bg-[#FDB913] dark:bg-[#966b04] text-[#002060] dark:text-amber-100 font-semibold p-1.5 sm:p-2 text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div className="text-xs sm:text-sm md:text-base font-semibold">{t('contents.sub_program.dayandtime')}</div>
                                    <div className="text-[10px] sm:text-xs md:text-sm font-normal"><span className="font-simfang">授课时间</span></div>
                                </div>
                            </th>
                            <th className="w-1/3 border border-gray-400 dark:border-slate-700 bg-[#FDB913] dark:bg-[#966b04] text-[#002060] dark:text-amber-100 font-semibold p-1.5 sm:p-2 text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div className="text-xs sm:text-sm md:text-base font-semibold">{t('contents.sub_program.term_title')}</div>
                                    <div className="text-[10px] sm:text-xs md:text-sm font-normal"><span className="font-simfang">每年学期（四个学期）</span></div>
                                </div>
                            </th>
                            <th className="w-1/3 border border-gray-400 dark:border-slate-700 bg-[#FDB913] dark:bg-[#966b04] text-[#002060] dark:text-amber-100 font-semibold p-1.5 sm:p-2 text-center align-middle">
                                <div className="flex flex-col items-center justify-center text-center gap-0.5">
                                    <div className="text-xs sm:text-sm md:text-base font-semibold">{t('contents.tuitions.duration')}</div>
                                    <div className="text-[10px] sm:text-xs md:text-sm font-normal"><span className="font-simfang">学期</span></div>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            {/* Days & Time Column */}
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] p-2 sm:p-3 text-center align-top">
                                <div className="text-xs sm:text-sm md:text-base font-semibold text-[#002060] dark:text-slate-200">{t('contents.sub_program.dt_mon_fri')}</div>
                                <div className="text-xs sm:text-sm text-[#002060] dark:text-slate-300 mb-2 font-simfang">周一至周五</div>

                                <div className="grid grid-cols-1 gap-1 text-[10px] sm:text-xs md:text-sm font-medium text-[#002060] dark:text-slate-200 pt-1 ">
                                    <div className="flex flex-col items-center justify-center gap-1 text-[8px] md:text-[14px] font-medium text-[#002060] dark:text-slate-200">
                                        <div className=' '>{t('contents.sub_program.morning')}: 7:45AM-10:45AM</div>
                                        <div className=' '>{t('contents.sub_program.afternoon')}: 1:45PM-4:45PM</div>
                                    </div>

                                </div>
                            </td>

                            {/* Terms Column */}
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] p-2 sm:p-3 text-center align-top">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1 text-[10px] sm:text-xs md:text-sm font-semibold text-[#002060] dark:text-slate-200">
                                    <div>
                                        <div>{t('contents.sub_program.march_september')}</div>
                                        <div className="italic font-normal font-simfang text-slate-600 dark:text-slate-400">3月份 - 9月份</div>
                                    </div>
                                    <div>
                                        <div>{t('contents.sub_program.june_december')}</div>
                                        <div className="italic font-normal font-simfang text-slate-600 dark:text-slate-400">6月份 - 12月份</div>
                                    </div>
                                    <div>
                                        <div>{t('contents.sub_program.september_march')}</div>
                                        <div className="italic font-normal font-simfang text-slate-600 dark:text-slate-400">9月份 - 3月份</div>
                                    </div>
                                    <div>
                                        <div>{t('contents.sub_program.december_june')}</div>
                                        <div className="italic font-normal font-simfang text-slate-600 dark:text-slate-400">12月份 - 6月份</div>
                                    </div>
                                </div>
                            </td>

                            {/* Duration Column */}
                            <td className="border border-gray-400 dark:border-slate-700 bg-white dark:bg-[#162038] p-2 sm:p-3 text-center align-top">

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10px] sm:text-xs md:text-sm font-semibold text-[#002060] dark:text-slate-200">
                                    <div className="text-center sm:text-left pl-0 sm:pl-2">
                                        <div>{t('contents.sub_program.level')}</div>
                                        <div>={t('contents.sub_program.months')}</div>
                                        <div>={t('contents.sub_program.hours')}</div>
                                    </div>
                                    <div className="text-center sm:text-left italic font-normal font-simfang text-slate-600 dark:text-slate-400 pl-0 sm:pl-2">
                                        <div>1 等级 = 1 学期</div>
                                        <div>= 6 个月</div>
                                        <div>= 360 小时</div>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <br />
            <h1 className='md:text-lg text-xs font-semibold text-blue-800 dark:text-sky-400 text-center'>{t('contents.tuitions.txt_foot')}</h1>
            <div className='h-5'></div>
        </section>
    );
}
