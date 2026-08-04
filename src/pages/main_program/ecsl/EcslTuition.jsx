import React from 'react';
import { useTranslation } from 'react-i18next';
import usePageTitle from '@/utils/usePageTitle';

export default function EcslTuition() {
    usePageTitle('អង់គ្លេស-ចិន', 'ECSL Program');
    const { t } = useTranslation();

    const renderHeader = () => (
        <thead className="border border-gray-500">
            <tr>
                <th rowSpan={3} className="w-1/5 border border-gray-500 text-center text-[#0B3F70] bg-white md:text-base text-[11px] sm:text-xs p-1 sm:p-2">
                    {t('contents.tuitions.levels')}<br />
                    标准等级
                </th>
                <th colSpan={4} className="w-4/5 border border-gray-500 text-center text-[#0B3F70] bg-white md:text-base text-[11px] sm:text-xs p-1 sm:p-2">
                    {t('header.tuition_fee')}<br />
                    学费
                </th>
            </tr>
            <tr>
                <th colSpan={2} className="w-2/5 border border-gray-500 text-center text-[#0B3F70] bg-white md:text-base text-[11px] sm:text-xs p-1 sm:p-2">
                    {t('contents.tuitions.3month')}<br /> 三个月
                </th>
                <th colSpan={2} className="w-2/5 border border-gray-500 text-center text-[#0B3F70] bg-white md:text-base text-[11px] sm:text-xs p-1 sm:p-2">
                    {t('contents.tuitions.6month')}<br /> 六个月
                </th>
            </tr>
            <tr>
                <th className="w-1/5 border border-gray-500 text-center text-[#0B3F70] bg-[#D9E1F2] md:text-xs text-[10px] p-1 sm:p-1.5">
                    {t('contents.tuitions.esl')} <br />英文学费
                </th>
                <th className="w-1/5 border border-gray-500 text-center text-[#0B3F70] bg-[#FCE4D6] md:text-xs text-[10px] p-1 sm:p-1.5">
                    {t('contents.tuitions.csl')} <br />中文费
                </th>
                <th className="w-1/5 border border-gray-500 text-center text-[#0B3F70] bg-[#D9E1F2] md:text-xs text-[10px] p-1 sm:p-1.5">
                    {t('contents.tuitions.esl')} <br /> 英文学费
                </th>
                <th className="w-1/5 border border-gray-500 text-center text-[#0B3F70] bg-[#FCE4D6] md:text-xs text-[10px] p-1 sm:p-1.5">
                    {t('contents.tuitions.csl')}<br /> 中文费
                </th>
            </tr>
        </thead>
    );

    return (
        <section className='md:w-11/12 w-full m-auto md:px-5 px-0'>
            {/* Header Title */}
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] flex justify-center items-center font-bold'>
                <h1 className='text-white text-center md:text-xl text-base'>
                    {t('header.tuition_fee')} <br /> 学费
                </h1>
            </div>

            {/* 1. Starter 1-2 */}
            <h1 className='text-[#0B3F70] md:text-lg text-sm p-3 mt-2 font-medium'>
                {t('contents.sub_program.sub_ecsl_1')}
            </h1>
            <table className="table-fixed w-full border-collapse border border-gray-500">
                {renderHeader()}
                <tbody>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Starter 1</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 120</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 120</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 225</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 225</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Starter 2</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 120</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 120</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 225</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 225</td>
                    </tr>
                </tbody>
            </table>

            {/* 2. Preschool 1-6 */}
            <h1 className='text-[#0B3F70] md:text-lg text-sm p-3 mt-4 font-medium'>
                {t('contents.sub_program.sub_ecsl_2')}
            </h1>
            <table className="table-fixed w-full border-collapse border border-gray-500">
                {renderHeader()}
                <tbody>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Preschool 1</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 135</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 135</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 250</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 250</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Preschool 2</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 135</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 135</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 250</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 250</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Preschool 3</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 135</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 135</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 250</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 250</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Preschool 4</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 140</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 140</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 275</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 275</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Preschool 5</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 140</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 140</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 275</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 275</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Preschool 6</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 140</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 140</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 275</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 275</td>
                    </tr>
                </tbody>
            </table>

            {/* 3. Level 1-6 */}
            <h1 className='text-[#0B3F70] md:text-lg text-sm p-3 mt-4 font-medium'>
                {t('contents.sub_program.sub_ecsl_3')}
            </h1>
            <table className="table-fixed w-full border-collapse border border-gray-500">
                {renderHeader()}
                <tbody>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 1</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 160</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 160</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 300</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 300</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 2</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 160</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 160</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 300</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 300</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 3</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 160</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 160</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 300</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 300</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 4</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 170</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 170</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 325</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 325</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 5</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 170</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 170</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 325</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 325</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 6</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 170</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 170</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 325</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 325</td>
                    </tr>
                </tbody>
            </table>

            {/* 4. Level 7-12 */}
            <h1 className='text-[#0B3F70] md:text-lg text-sm p-3 mt-4 font-medium'>
                {t('contents.sub_program.sub_ecsl_4')}
            </h1>
            <table className="table-fixed w-full border-collapse border border-gray-500">
                {renderHeader()}
                <tbody>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 7</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 185</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 185</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 350</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 350</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 8</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 185</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 185</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 350</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 350</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 9</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 185</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 185</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 350</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 350</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 10</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 195</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 195</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 375</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 375</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 11</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 195</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 195</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 375</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 375</td>
                    </tr>
                    <tr>
                        <td className="text-center border border-gray-500 bg-white text-[#0B3F70] font-medium md:text-base text-xs p-2">Level 12</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 195</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 195</td>
                        <td className="text-center border border-gray-500 bg-[#D9E1F2] text-[#002060]  md:text-base text-xs p-2">$ 375</td>
                        <td className="text-center border border-gray-500 bg-[#FCE4D6] text-[#002060]  md:text-base text-xs p-2">$ 375</td>
                    </tr>
                </tbody>
            </table>

            {/* Date / Schedule Section */}
            <div className='md:w-full md:p-3 p-2 bg-[#1F90FF] mt-5 font-medium'>
                <h1 className='text-white text-center '>
                    {t('contents.sub_program.dayandtime')}<br /> 授课时间
                </h1>
            </div>
            <table className="table-fixed w-full border-collapse border border-gray-500 mt-2">
                <thead>
                    <tr>
                        <th className="w-1/3 text-center bg-[#dddddd] border border-gray-500 text-black font-semibold md:text-base text-xs p-2">
                            {t('contents.sub_program.dayandtime')} <br />授课时间
                        </th>
                        <th className="w-1/3 text-center bg-[#dddddd] border border-gray-500 text-black font-semibold md:text-base text-xs p-2">
                            {t('contents.sub_program.term_title')} <br /> 每年学期 (四个学期)
                        </th>
                        <th className="w-1/3 text-center bg-[#dddddd] border border-gray-500 text-black font-semibold md:text-base text-xs p-2">
                            {t('contents.tuitions.duration')} <br />期間
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border border-gray-500 text-center md:text-base text-xs p-2">
                            {t('contents.sub_program.dt_mon_fri')}<br />周一至周五
                            <br /> 05:30 PM - 07:00 PM
                        </td>
                        <td className="border border-gray-500 text-center md:text-base text-xs p-2">
                            {t('contents.sub_program.term_csl_jan_july')}
                            <br />
                            {t('contents.sub_program.term_csl_july_jun')}
                            <br />
                            {t('contents.sub_program.term_csl_apr_oct')}
                            <br />
                            {t('contents.sub_program.term_csl_oct_apr')}
                        </td>
                        <td className="border border-gray-500 text-center md:text-base text-xs p-2">
                            1 Level = 1 Term
                            <br />
                            = 6 Months
                            <br />
                            = 195 Hours
                        </td>
                    </tr>
                </tbody>
            </table>
            <h1 className='md:text-lg text-xs  text-blue-800 text-center mt-5'>{t('contents.tuitions.txt_foot')}</h1>
            <div className='h-5'></div>
        </section>
    );
}
