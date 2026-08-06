import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function itpcTuition() {
    usePageTitle('ថ្នាក់ត្រៀមប្រឡងតេស្តអន្តរជាតិ', 'Internation Preparation Courses');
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
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.program')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('header.tuition_fee')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.duration')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle whitespace-normal">{t('header.main_program.test')}</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 120</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">40 {t('contents.tuitions.hours')}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] flex justify-center items-center mt-4 rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-extrabold text-base md:text-xl'>{t('contents.sub_program.dayandtime')}</h1>
            </div> 
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-auto border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th colSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.dayandtime')}</th>
                            <th rowSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.term_title')}</th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.dt_mon_fri')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.dt_sat_sun')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium md:text-lg text-[10px] p-2.5 align-middle whitespace-normal"> 
                                8:00 AM - 10:30 AM 
                                <br />2:00 PM - 4:30 PM 
                                <br />5:30 PM - 7:30 PM 
                            </td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium md:text-lg text-[10px] p-2.5 align-middle whitespace-normal">
                                {t('contents.sub_program.itpc_saturday')} 
                                <br />2:00 PM - 5:00 PM 
                                <br />
                                {t('contents.sub_program.itpc_sunday')}</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium md:text-lg text-[10px] p-2.5 align-middle whitespace-normal">
                                {t('contents.sub_program.term_itpc_feb_may')} 
                                <br />{t('contents.sub_program.term_itpc_may_aug')} 
                                <br />{t('contents.sub_program.term_itpc_aug_nov')} 
                                <br />{t('contents.sub_program.term_itpc_nov_feb')}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    )
}
