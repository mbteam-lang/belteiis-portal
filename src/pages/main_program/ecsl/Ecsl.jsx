import React from 'react';
import { useNavigate } from 'react-router-dom';
import usePageTitle from '@/utils/usePageTitle';
import { useTranslation } from 'react-i18next';
import { ecslMenu } from '@/data/ecsl';
import SchoolIcon from '@mui/icons-material/School';
import CardList from '@/components/CardList';
import NotFound from '@/pages/NotFound.jsx';

export default function Ecsl() {
    const navigate = useNavigate();
    usePageTitle('អង់គ្លេស-ចិន', 'ECSL Program');
    const { t } = useTranslation();

    return (
        <section className='max-w-7xl w-full m-auto md:px-5 px-0 select-none'>
            {/* <div className=" p-1 md:p-6 mb-6">
                {ecslMenu.map((item, index) => (
                    <div className="space-y-2" key={index}>
                        <div className='flex items-center gap-4 border-b pb-4 mb-4'>
                            <div className='lg:w-14 lg:h-14 w-12 h-12 bg-[#BFE2EA] flex justify-center items-center rounded-full'>
                                <div className='lg:w-10 lg:h-10 w-8 h-8 bg-[#0181ca] rounded-full flex justify-center items-center'>
                                    <div className='text-white flex justify-center items-center' style={{ width: '20px', height: '20px' }}>
                                        <SchoolIcon />
                                    </div>
                                </div>
                            </div>
                            <h2 className="md:text-xl text-lg font-semibold text-gray-700">{t(item.title)}</h2>
                        </div>
                        <div className="flex flex-col gap-1">
                            {item.sub_programs.map((sub_program, idx) => (
                                <CardList
                                    key={sub_program.id}
                                    image={sub_program.image}
                                    title={t(sub_program.title)}
                                    description={sub_program.description ? t(sub_program.description) : undefined}
                                    color={sub_program.color}
                                    theme={sub_program.theme}
                                    index={idx}
                                    onClick={() => navigate(`/ecsl-details/${sub_program.id}`)}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div> */}
            <NotFound/>
        </section>
    );
}
