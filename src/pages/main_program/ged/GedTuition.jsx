import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function GedTuition() {
    usePageTitle('ចំណេះទូទៅ', 'General Education');
    const { t } = useTranslation();

    return (
        <section className='md:w-11/12 w-full m-auto md:px-5 px-0 space-y-6'>
            {/* Main Header */}
            <div className='w-full md:p-3 p-2 bg-[#1F90FF] flex justify-center items-center rounded-sm'>
                <h1 className='text-white text-center font-bold text-base md:text-xl'>
                    {t('header.tuition_fee')}
                </h1>
            </div>

            {/* Advanced Section */}
            <div className='space-y-2'>
                <h2 className='text-[#086BB6] md:text-lg text-sm font-semibold'>
                    {t('contents.tuitions.advanced')}
                </h2>
                <table className="w-full table-auto border-collapse border border-slate-300">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 text-center font-medium text-white bg-[#028F89] md:text-lg text-sm p-2">
                                {t('contents.tuitions.grade')}
                            </th>
                            <th colSpan="3" className="border border-slate-300 text-center font-medium text-white bg-[#028F89] md:text-lg text-sm p-2">
                                {t('header.tuition_fee')}
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#028F89] md:text-lg text-sm p-2">
                                {t('contents.tuitions.semester1')}
                            </th>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#028F89] md:text-lg text-sm p-2">
                                {t('contents.tuitions.semester2')}
                            </th>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#028F89] md:text-lg text-sm p-2">
                                {t('contents.tuitions.year')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even:bg-[#CBD5EE] odd:bg-gray-100">
                            <td className="text-center border border-slate-300 text-slate-800 font-semibold md:text-lg text-xs p-2.5 whitespace-normal align-middle">
                                {t('contents.tuitions.sub_advanced')}
                            </td>
                            <td className="text-center border border-slate-300 text-slate-800 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 270</td>
                            <td className="text-center border border-slate-300 text-slate-800 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 270</td>
                            <td className="text-center border border-slate-300 text-slate-800 font-semibold md:text-lg text-xs p-2.5 align-middle">$ 500</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan="4" className="md:p-3 p-2 border border-slate-300 text-center font-medium text-white bg-[#028F89] md:text-lg text-sm">
                                {t('contents.tuitions.foot_enrollment')}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Elementary Section */}
            <div className='space-y-2'>
                <h2 className='text-[#086BB6] md:text-lg text-sm font-semibold'>
                    {t('contents.tuitions.elementary')}
                </h2>
                <table className="w-full table-auto border-collapse border border-slate-300">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 text-center font-medium text-white bg-[#F7941D] md:text-lg text-sm p-2">
                                {t('contents.tuitions.grade')}
                            </th>
                            <th colSpan="3" className="border border-slate-300 text-center font-medium text-white bg-[#F7941D] md:text-lg text-sm p-2">
                                {t('header.tuition_fee')}
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#F7941D] md:text-lg text-sm p-2">
                                {t('contents.tuitions.semester1')}
                            </th>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#F7941D] md:text-lg text-sm p-2">
                                {t('contents.tuitions.semester2')}
                            </th>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#F7941D] md:text-lg text-sm p-2">
                                {t('contents.tuitions.year')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { grade: '1', s1: '$ 320', s2: '$ 320', yr: '$ 600' },
                            { grade: '2', s1: '$ 320', s2: '$ 320', yr: '$ 600' },
                            { grade: '3', s1: '$ 345', s2: '$ 345', yr: '$ 650' },
                            { grade: '4', s1: '$ 345', s2: '$ 345', yr: '$ 650' },
                            { grade: '5', s1: '$ 370', s2: '$ 370', yr: '$ 700' },
                            { grade: '6', s1: '$ 370', s2: '$ 370', yr: '$ 700' },
                        ].map((row) => (
                            <tr key={row.grade} className="even:bg-[#FABE77] odd:bg-gray-100">
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.grade}</td>
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.s1}</td>
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.s2}</td>
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.yr}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan="4" className="md:p-3 p-2 border border-slate-300 text-center font-medium text-white bg-[#F7941D] md:text-lg text-sm">
                                {t('contents.tuitions.foot_enrollment')}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Junior Section */}
            <div className='space-y-2'>
                <h2 className='text-[#086BB6] md:text-lg text-sm font-semibold'>
                    {t('contents.tuitions.junior')}
                </h2>
                <table className="w-full table-auto border-collapse border border-slate-300">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="border border-slate-300 text-center font-medium text-white bg-[#29ABE2] md:text-lg text-sm p-2">
                                {t('contents.tuitions.grade')}
                            </th>
                            <th colSpan="3" className="border border-slate-300 text-center font-medium text-white bg-[#29ABE2] md:text-lg text-sm p-2">
                                {t('header.tuition_fee')}
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#29ABE2] md:text-lg text-sm p-2">
                                {t('contents.tuitions.semester1')}
                            </th>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#29ABE2] md:text-lg text-sm p-2">
                                {t('contents.tuitions.semester2')}
                            </th>
                            <th className="border border-slate-300 text-center font-medium text-white bg-[#29ABE2] md:text-lg text-sm p-2">
                                {t('contents.tuitions.year')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { grade: '7', s1: '$ 420', s2: '$ 420', yr: '$ 800' },
                            { grade: '8', s1: '$ 420', s2: '$ 420', yr: '$ 800' },
                            { grade: '9', s1: '$ 445', s2: '$ 445', yr: '$ 850' },
                            { grade: '10', s1: '$ 445', s2: '$ 445', yr: '$ 850' },
                            { grade: '11', s1: '$ 445', s2: '$ 445', yr: '$ 850' },
                            { grade: '12', s1: '$ 445', s2: '$ 445', yr: '$ 850' },
                        ].map((row) => (
                            <tr key={row.grade} className="even:bg-[#a9ddf3] odd:bg-gray-100">
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.grade}</td>
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.s1}</td>
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.s2}</td>
                                <td className="text-center border border-slate-300 md:text-lg text-xs p-2">{row.yr}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan="4" className="md:p-3 p-2 border border-slate-300 text-center font-medium text-white bg-[#29ABE2] md:text-lg text-sm">
                                {t('contents.tuitions.foot_enrollment')}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Schedule Section */}
            <div className='space-y-2'>
                <div className='w-full md:p-3 p-2 bg-[#1F90FF] flex justify-center items-center rounded-sm'>
                    <h2 className='text-white text-center font-bold text-base md:text-xl'>
                        {t('contents.sub_program.dayandtime')}
                    </h2>
                </div>
                <table className="w-full table-auto border-collapse border border-slate-300">
                    <thead>
                        <tr>
                            <th className="w-1/3 text-center bg-[#dddddd] border border-slate-300 text-black font-semibold md:text-lg text-sm p-2">
                                {t('contents.tuitions.grade')}
                            </th>
                            <th className="w-1/3 text-center bg-[#dddddd] border border-slate-300 text-black font-semibold md:text-lg text-sm p-2">
                                {t('contents.tuitions.day')}
                            </th>
                            <th className="w-1/3 text-center bg-[#dddddd] border border-slate-300 text-black font-semibold md:text-lg text-sm p-2">
                                {t('contents.tuitions.time')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-slate-300 text-center md:text-base text-xs p-2">
                                {t('contents.tuitions.sub_elementary')}
                            </td>
                            <td className="border border-slate-300 text-center md:text-base text-xs p-2">
                                {t('contents.sub_program.dt_mon_sat')}
                            </td>
                            <td className="border border-slate-300 text-center md:text-base text-xs p-2">
                                {t('contents.sub_program.dt_morning')}<br />{t('contents.sub_program.dt_afternoon')}
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-slate-300 text-center md:text-base text-xs p-2">
                                {t('contents.tuitions.sub_junior')}
                            </td>
                            <td className="border border-slate-300 text-center md:text-base text-xs p-2">
                                {t('contents.sub_program.dt_mon_sat')}
                            </td>
                            <td className="border border-slate-300 text-center md:text-base text-xs p-2">
                                {t('contents.sub_program.dt_6_12_morning')}<br />{t('contents.sub_program.dt_6_12_afternoon')}
                            </td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            {/* Fixed colSpan="3" to match 3 columns in this table */}
                            <td colSpan="3" className="md:p-3 p-2 border border-slate-300 text-center font-medium text-black bg-[#dddddd] md:text-lg text-sm">
                                {t('contents.tuitions.new_academic')}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <p className='md:text-lg text-xs font-bold text-blue-800 text-center pt-2'>
                {t('contents.tuitions.txt_foot')}
            </p>
        </section>
    );
}