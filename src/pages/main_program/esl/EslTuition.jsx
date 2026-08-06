import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function EslTuition() {
    usePageTitle('ភាសាអង់គ្លេសទូទៅ', 'ESL Program');
    const { t } = useTranslation();
    return (
        <section className='md:w-11/12 w-full m-auto md:px-5 px-0'>
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] flex justify-center items-center rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-extrabold text-base md:text-xl'>{t('header.tuition_fee')}</h1>
            </div>
            {/* Preschool */}
            <h1 className='text-[#086BB6] dark:text-sky-300 md:text-xl text-base font-extrabold p-3'>{t('contents.sub_program.sub_esl_1')}</h1>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-fixed border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-pink-500 dark:bg-pink-700 w-28 sm:w-36 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')}</th>
                            <th colSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-pink-500 dark:bg-pink-700 md:text-lg text-xs p-2.5 align-middle">{t('header.tuition_fee')}</th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-pink-500 dark:bg-pink-700 md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.3month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-pink-500 dark:bg-pink-700 md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.6month')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">Preschool 1</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">Preschool 2</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">Preschool 3</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>

                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">Preschool 4</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">Preschool 5</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">Preschool 6</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-pink-200 dark:even:bg-[#331c28] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan={3} className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-pink-500 dark:bg-pink-700 md:text-lg text-xs">{t('contents.tuitions.foot_enrollment')}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            
            {/* Young */}
            <h1 className='text-[#086BB6] dark:text-sky-300 md:text-xl text-base font-extrabold p-3'>{t('contents.sub_program.sub_esl_2')}</h1>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-fixed border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 w-28 sm:w-36 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')}</th>
                            <th colSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.els_full_time')}</th>
                            <th colSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.els_part_time')}</th>

                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.3month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.6month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.3month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.6month')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">1</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 175</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 330</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">2</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 175</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 330</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">3</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 175</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 330</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 160</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 300</td>
                        </tr>

                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">4</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 185</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 350</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 320</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">5</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 185</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 350</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 320</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">6</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 185</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 350</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 320</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan="5" className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-red-600 dark:bg-rose-700 md:text-lg text-xs">{t('contents.tuitions.foot_enrollment')}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            {/* Adult */}
            <h1 className='text-[#086BB6] dark:text-sky-300 md:text-xl text-base font-extrabold p-3'>{t('contents.sub_program.sub_esl_3')}</h1>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-fixed border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] w-28 sm:w-36 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')}</th>
                            <th colSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.els_full_time')}</th>
                            <th colSpan={2} className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.els_part_time')}</th>

                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.3month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.6month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.3month')}</th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.6month')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">7</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 195</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 370</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 175</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 330</td>
                        </tr>
                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">8</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 195</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 370</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 175</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 330</td>
                        </tr>
                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">9</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 195</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 370</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 175</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 330</td>
                        </tr>

                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">10</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 210</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 400</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 180</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 340</td>
                        </tr>
                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">11</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 210</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 400</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 180</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 340</td>
                        </tr>
                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">12</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 210</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 400</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 180</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 340</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-[#C2C4D3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan={5} className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-bold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:w-16 md:text-lg text-xs">{t('contents.tuitions.foot_enrollment')}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] flex justify-center items-center mt-5 rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-extrabold text-base md:text-xl'>{t('contents.sub_program.dayandtime')}</h1>
            </div>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-auto border-collapse w-full min-w-[320px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th className="md:w-auto w-28 text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold md:text-lg text-sm p-2.5 align-middle">{t('contents.tuitions.grade')}</th>
                            <th className="md:w-auto w-28 text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold md:text-lg text-sm p-2.5 align-middle">{t('contents.sub_program.dayandtime')}</th>
                            <th className="text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold md:text-lg text-sm p-2.5 align-middle">{t('contents.sub_program.term_title')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.els_full_time')}</td>
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle">
                                {t('contents.sub_program.dt_mon_fri')}
                                <br /> {t('contents.sub_program.esl_morning')}:
                                <br /> {t('contents.sub_program.esl_afternoon')}:
                            </td>
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle" rowSpan={2}>
                                {t('contents.sub_program.term_esl_mar_sep')}<br />
                                {t('contents.sub_program.term_esl_june_dec')}<br />
                                {t('contents.sub_program.term_esl_sep_mar')}<br />
                                {t('contents.sub_program.term_esl_dec_june')}
                            </td>
                        </tr>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle">{t('contents.sub_program.els_part_time')}</td>
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle">
                                {t('contents.sub_program.dt_mon_fri')}
                                <br />{t('contents.sub_program.esl_evening')}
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
