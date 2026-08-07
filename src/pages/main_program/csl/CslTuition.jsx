import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function CslTuition() {
    usePageTitle('ភាសាចិនទូទៅ', 'CSL Program');
    const { t } = useTranslation();
    return (
        <section className='max-w-7xl w-full m-auto md:px-5 px-0 select-none'>
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] flex justify-center items-center rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-semibold text-base md:text-xl'>
                    {t('header.tuition_fee')} <br /> 
                    <p className="font-simfang"> 学费</p>
                </h1>
            </div>
            {/* Preschool */}
            <h1 className='text-[#086BB6] dark:text-sky-300 md:text-xl text-base font-semibold p-3'>{t('contents.sub_program.sub_csl_1')} <br /> 
                <p className="font-simfang"> 
                    学前课程
                </p>
            </h1>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-fixed border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-red-500 dark:bg-rose-700 w-28 sm:w-36 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')} <br /> 
                                <p className="font-simfang">标准等级</p>
                            </th>
                            <th colSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-red-500 dark:bg-rose-700 md:text-lg text-xs p-2.5 align-middle">{t('header.tuition_fee')} <br /> 
                                <p className="font-simfang"> 学费</p>
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-red-500 dark:bg-rose-700 md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.3month')} <br /> 
                                <p className="font-simfang">三个月</p>
                            </th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-red-500 dark:bg-rose-700 md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.6month')} <br /> 
                                <p className="font-simfang">六个月</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Preschool 1</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 140</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 260</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Preschool 2</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 140</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 260</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Preschool 3</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 140</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 260</td>
                        </tr>

                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Preschool 4</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 150</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 280</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Preschool 5</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 150</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 280</td>
                        </tr>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Preschool 6</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 150</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 280</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-red-200 dark:even:bg-[#331a22] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan="3" className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-red-500 dark:bg-rose-700 md:text-lg text-xs">
                                {t('contents.tuitions.foot_enrollment')} 
                                <br />
                                <p className="font-simfang">每天都可以報名！</p>
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Young Learners */}
            <h1 className='text-[#086BB6] dark:text-sky-300 md:text-xl text-base font-semibold p-3'>{t('contents.sub_program.sub_csl_2')} <br /> <p className="font-simfang">少年班</p></h1>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-fixed border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0086B5] dark:bg-[#0284c7] w-28 sm:w-36 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')} <br /> <p className="font-simfang">​标准等级</p> </th>
                            <th colSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs p-2.5 align-middle">{t('header.tuition_fee')} <br /><p className="font-simfang">学费</p> </th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.3month')} <br /><p className="font-simfang">三个月</p> </th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.6month')} <br /> <p className="font-simfang">六个月</p> </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 1</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 320</td>
                        </tr>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 2</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 320</td>
                        </tr>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 3</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 170</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 320</td>
                        </tr>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 4</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 180</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 340</td>
                        </tr>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 5</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 180</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 340</td>
                        </tr>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 6</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 180</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 340</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-[#a9ddf3] dark:even:bg-[#1a2d42] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan="3" className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0086B5] dark:bg-[#0284c7] md:text-lg text-xs">
                                {t('contents.tuitions.foot_enrollment')}
                                <br />
                                 <p className="font-simfang">每天都可以報名！</p>
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Adults */}
            <h1 className='text-[#086BB6] dark:text-sky-300 md:text-xl text-base font-semibold p-3'>{t('contents.sub_program.sub_csl_3')} <br /> <p className="font-simfang">青年班</p></h1>
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-fixed border-collapse w-full min-w-[340px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0B3F70] dark:bg-[#0369a1] w-28 sm:w-36 md:text-lg text-xs p-2.5 align-middle">{t('contents.tuitions.levels')} <br /> <p className="font-simfang">标准等级</p></th>
                            <th colSpan="2" className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs p-2.5 align-middle">{t('header.tuition_fee')} <br /> <p className="font-simfang">学费</p></th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.3month')} <br /> <p className="font-simfang">三个月</p></th>
                            <th className="border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#0B3F70] dark:bg-[#0369a1] md:text-lg text-xs w-1/2 p-2.5 align-middle">{t('contents.tuitions.6month')} <br /> <p className="font-simfang">六个月</p></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-[#CBD5EE] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 7</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 195</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 370</td>
                        </tr>
                        <tr className="even:bg-[#CBD5EE] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 8</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 195</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 370</td>
                        </tr>
                        <tr className="even:bg-[#CBD5EE] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 9</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 195</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 370</td>
                        </tr>
                        <tr className="even:bg-[#CBD5EE] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 10</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 205</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 390</td>
                        </tr>
                        <tr className="even:bg-[#CBD5EE] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 11</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 205</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 390</td>
                        </tr>
                        <tr className="even:bg-[#CBD5EE] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">Level 12</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 205</td>
                            <td className="text-center border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 md:text-lg text-xs p-2.5 align-middle">$ 390</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="even:bg-[#0ca0d1] dark:even:bg-[#1e293b] odd:bg-gray-100 dark:odd:bg-[#0f172a]">
                            <td colSpan="3" className="md:p-3 p-2 border border-slate-300 dark:border-slate-700 text-center font-semibold text-white bg-[#3C94DB] dark:bg-[#0369a1] md:text-lg text-xs">
                                {t('contents.tuitions.foot_enrollment')}
                            <br />
                               <p className="font-simfang">每天都可以報名！</p>    
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            {/* Date */}
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] dark:bg-[#0284c7] mt-5 rounded-t-lg sm:rounded-none shadow-md'>
                <h1 className='text-white text-center font-semibold text-base md:text-xl'>{t('contents.sub_program.dayandtime')} 
                    <br /> <p className="font-simfang">授课时间</p>
                </h1>
            </div> 
            <div className='overflow-x-auto w-full my-2 rounded-lg border border-slate-300 dark:border-slate-700 shadow-sm'>
                <table className="table-auto border-collapse w-full min-w-[320px] bg-white dark:bg-[#1e293b]">
                    <thead>
                        <tr>
                            <th className="md:w-auto w-28 text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold md:text-lg text-sm p-2.5 align-middle">
                                {t('contents.sub_program.dayandtime')} <br /> <p className="font-simfang">授课时间</p></th>
                            <th className="text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold md:text-lg text-sm p-2.5 align-middle">
                                {t('contents.sub_program.term_title')} <br /> <p className="font-simfang">每年学期 (四个学期)</p></th>
                            <th className="md:w-auto w-28 text-center bg-[#dddddd] dark:bg-[#334155] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold md:text-lg text-sm p-2.5 align-middle">
                                {t('contents.tuitions.duration')} <br /> <p className="font-simfang">期間</p></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-gray-100 dark:even:bg-[#1e293b] odd:bg-white dark:odd:bg-[#0f172a]">
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle -tracking-wide">
                                {t('contents.sub_program.dt_mon_fri')}<br />  <p className="font-simfang">周一至周五</p>
                                <br /> 05:30 PM - 07:00 PM
                            </td>
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle -tracking-wide">
                                {t('contents.sub_program.term_csl_jan_july')}
                                <br/> 
                                {t('contents.sub_program.term_csl_july_jun')}
                                <br /> 
                                {t('contents.sub_program.term_csl_apr_oct')}
                                <br /> 
                                {t('contents.sub_program.term_csl_oct_apr')}
                            </td>
                            <td className="border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-medium text-wrap text-center md:text-lg text-xs p-2.5 align-middle -tracking-wide">
                                1 Level  = 1 Term 
                                <br/>
                                = 6 Months
                                <br/>
                                = 195 Hours
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='h-5'></div>
        </section>
    )
}
