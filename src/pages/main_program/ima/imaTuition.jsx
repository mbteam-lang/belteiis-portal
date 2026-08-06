import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function imaTuition() {
    usePageTitle('កម្មវិធី អភិវឌ្ឍបញ្ញា IMA', 'Intelligent Mental-Arithmetic');
    const { t } = useTranslation();
    return (
        <section className='md:w-11/12 w-full m-auto md:px-5 px-0'>
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] flex justify-center items-center rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-extrabold text-base md:text-xl'>{t('header.tuition_fee')}</h1>
            </div>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-auto border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] w-44 sm:w-56 md:w-64 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')}</th>
                            <th colSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('header.tuition_fee')}</th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.2month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.4month')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#FFDFC8] dark:odd:bg-[#2e1d13]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 1 (Foundation)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 80</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 150</td>
                        </tr>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#FFDFC8] dark:odd:bg-[#2e1d13]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 2 (Basic)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 80</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 150</td>
                        </tr>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#FFDFC8] dark:odd:bg-[#2e1d13]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 3 (Elementary A)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 80</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 150</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#FFDFC8] dark:odd:bg-[#2e1d13]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 4 (Elementary B)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 90</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#FFDFC8] dark:odd:bg-[#2e1d13]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 5 (Intermediate A)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 90</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#FFDFC8] dark:odd:bg-[#2e1d13]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 6 (Intermediate B)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 90</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#F1DBDE] dark:odd:bg-[#2d1c23]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 7 (Higher A)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 110</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 200</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#F1DBDE] dark:odd:bg-[#2d1c23]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 8 (Higher B)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 110</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 200</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#F1DBDE] dark:odd:bg-[#2d1c23]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 9 (Higher C)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 110</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 200</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#F1DBDE] dark:odd:bg-[#2d1c23]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 10 (Advance A)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 130</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 250</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#F1DBDE] dark:odd:bg-[#2d1c23]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 11 (Advance B)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 130</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 250</td>
                        </tr>

                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-[#F1DBDE] dark:odd:bg-[#2d1c23]">
                            <td className="text-left border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">Level 12 (Grade)</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 130</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 250</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-red-400 dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan="3" className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs">{t('contents.tuitions.foot_enrollment')}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] flex justify-center items-center mt-4 rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-extrabold text-base md:text-xl'>{t('contents.sub_program.dayandtime')}</h1>
            </div>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-auto border-collapse w-full min-w-[320px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th className="md:w-auto w-28 text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold md:text-lg text-sm p-2.5 align-middle">{t('contents.sub_program.dayandtime')}</th>
                            <th className="text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold md:text-lg text-sm p-2.5 align-middle">{t('contents.sub_program.term_6')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle" rowSpan="2">
                                {t('contents.tuitions.saturday')}
                                <br />{t('contents.sub_program.dt_morning')}
                                <br />{t('contents.sub_program.dt_afternoon')}
                            </td>
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle">
                                {t('contents.sub_program.group_i')}
                                <br />{t('contents.sub_program.ima_part1')}
                                <br />{t('contents.sub_program.ima_part2')}
                                <br />{t('contents.sub_program.ima_part3')}
                            </td>
                        </tr>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle">
                                {t('contents.sub_program.group_ii')}
                                <br />{t('contents.sub_program.ima_part4')}
                                <br />{t('contents.sub_program.ima_part5')}
                                <br />{t('contents.sub_program.ima_part6')}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <h1 className='md:text-lg text-xs font-extrabold text-blue-800 dark:text-sky-300 text-center mt-5'>{t('contents.tuitions.txt_foot')}</h1>
            <div className='h-5'></div>
        </section>
    )
}
