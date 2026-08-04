// src/data/esl.js
import thumbnail1 from '@/assets/images/main_program/esl/Pre1_Pre6.png'
import thumbnail2 from '@/assets/images/main_program/esl/Lvl1_Lvl6.png'
import thumbnail3 from '@/assets/images/main_program/esl/Lvl7_Lvl12.png'

import Child1 from '@/assets/images/main_program/esl/esl_pre_child.jpg'
import Child2 from '@/assets/images/main_program/esl/esl_yl_child.jpg'
import Child3 from '@/assets/images/main_program/esl/esl_al_child.jpg'

import Cetificat1 from '@/assets/images/main_program/esl/esl_pre_certi.jpg'
import Cetificat2 from '@/assets/images/main_program/esl/esl_yl_certi.jpg'
import Cetificat3 from '@/assets/images/main_program/esl/esl_al_certi.jpg'

export const eslMenu = [
    {
        title: 'header.main_program.esl',
        sub_programs: [
            {
                title: 'contents.sub_program.sub_esl_1',
                description: 'contents.sub_program.sub_esl_1_desc',
                theme: 'green',
                color: "bg-[#5DC761] bg-opacity-30",
                image: thumbnail1,
                id: 1
            },
            {
                title: 'contents.sub_program.sub_esl_2',
                description: 'contents.sub_program.sub_esl_2_desc',
                theme: 'indigo',
                color: "bg-[#6777B3] bg-opacity-30",
                image: thumbnail2,
                id: 2
            },
            {
                title: 'contents.sub_program.sub_esl_3',
                description: 'contents.sub_program.sub_esl_3_desc',
                theme: 'red',
                color: "bg-[#FD706F] bg-opacity-30",
                image: thumbnail3,
                id: 3
            }
        ]
    }
];

export const eslDetails = [
    {
        certificate: 'contents.sub_program.certificate',
        dayandtime: 'contents.sub_program.dayandtime',
        term_title: 'contents.sub_program.term_title',
        details: [
            {
                id: 1,
                title: 'contents.sub_program.sub_esl_1',
                description: 'contents.sub_program.esl_descript1',
                terms: [
                    { title: 'contents.sub_program.term_esl_mar_sep', color: "bg-[#FF3B30] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_june_dec', color: "bg-[#08BFD0] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_sep_mar', color: "bg-[#3430FF] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_dec_june', color: "bg-[#FFB928] bg-opacity-10" },
                ],
                dt_full: [
                    { title: 'contents.sub_program.dt_mon_fri' },
                    { title: 'contents.sub_program.esl_morning' },
                    { title: 'contents.sub_program.esl_afternoon' },
                ],
                albums: [
                    { image: Cetificat1 },
                    { image: Child1 }
                ],
                video: 'https://www.youtube.com/embed/AEXySQA-b0U'
            },
            {
                id: 2,
                title: 'contents.sub_program.sub_esl_2',
                description: 'contents.sub_program.esl_descript2',
                terms: [
                    { title: 'contents.sub_program.term_esl_mar_sep', color: "bg-[#FF3B30] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_june_dec', color: "bg-[#08BFD0] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_sep_mar', color: "bg-[#3430FF] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_dec_june', color: "bg-[#FFB928] bg-opacity-10" },
                ],
                dt_full: [
                    { title: 'contents.sub_program.els_full_time' },
                    { title: 'contents.sub_program.dt_mon_fri' },
                    { title: 'contents.sub_program.esl_morning' },
                    { title: 'contents.sub_program.esl_afternoon' },
                ],
                dt_part: [
                    { title: 'contents.sub_program.els_part_time' },
                    { title: 'contents.sub_program.dt_mon_fri' },
                    { title: 'contents.sub_program.esl_evening' },
                ],
                albums: [
                    { image: Cetificat2 },
                    { image: Child2 }
                ],
                video: 'https://www.youtube.com/embed/kfF0zInXqac'
            },
            {
                id: 3,
                title: 'contents.sub_program.sub_ged_3',
                description: 'contents.sub_program.esl_descript3',
                terms: [
                    { title: 'contents.sub_program.term_esl_mar_sep', color: "bg-[#FF3B30] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_june_dec', color: "bg-[#08BFD0] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_sep_mar', color: "bg-[#3430FF] bg-opacity-10" },
                    { title: 'contents.sub_program.term_esl_dec_june', color: "bg-[#FFB928] bg-opacity-10" },
                ],
                dt_full: [
                    { title: 'contents.sub_program.els_full_time' },
                    { title: 'contents.sub_program.dt_mon_fri' },
                    { title: 'contents.sub_program.esl_morning' },
                    { title: 'contents.sub_program.esl_afternoon' },
                ],
                dt_part: [
                    { title: 'contents.sub_program.els_part_time' },
                    { title: 'contents.sub_program.dt_mon_fri' },
                    { title: 'contents.sub_program.esl_evening' },
                ],
                albums: [
                    { image: Cetificat3 },
                    { image: Child3 }
                ],
                video: 'https://www.youtube.com/embed/ojqlm3RAbsw'
            }
        ],
    }
];

