import GedThumb from '@/assets/images/main_program/ged/g1_g6.png';
import EslThumb from '@/assets/images/main_program/esl/Lvl1_Lvl6.png';
import CslThumb from '@/assets/images/main_program/csl/csl_yn_certi.jpg';
import EcslThumb from '@/assets/images/main_program/csl/csl_pre_certi.jpg';
import ImaThumb from '@/assets/images/main_program/ima/ima_exam_5.jpg';
import ItpcThumb from '@/assets/images/main_program/esl/Lvl7_Lvl12.png';

export const mainPrograms = [
    {
        id: 'ged',
        title: 'ចំណេះទូទៅ',
        titleEn: 'General Education (GED)',
        desc: 'ថ្នាក់បឋមសិក្សា ដល់ វិទ្យាល័យ (ថ្នាក់ទី១ - ១២) ស្របតាមកម្មវិធីក្រសួងអប់រំ យុវជន និងកីឡា',
        image: GedThumb,
        link: '/ged',
        badge: 'ថ្នាក់ទី ១-១២'
    },
    {
        id: 'esl',
        title: 'ភាសាអង់គ្លេសទូទៅ',
        titleEn: 'ESL Program',
        desc: 'ថ្នាក់ត្រៀម ដល់ កម្រិតទី១២ ផ្ដោតលើជំនាញ ស្ដាប់ និយាយ អាន និងសរសេរ ជាមួយគ្រូជនជាតិបរទេស',
        image: EslThumb,
        link: '/esl',
        badge: 'Preschool - Level 12'
    },
    {
        id: 'csl',
        title: 'ភាសាចិនទូទៅ',
        titleEn: 'CSL Program',
        desc: 'ថ្នាក់ត្រៀម កុមារ និងមនុស្សពេញវ័យ បណ្ដុះបណ្ដាលអក្សរចិន សំឡេង និងការសន្ទនាផ្ទាល់',
        image: CslThumb,
        link: '/csl',
        badge: 'Preschool - Level 12'
    },
    {
        id: 'ecsl',
        title: 'ភាសាអង់គ្លេស-ចិន',
        titleEn: 'ECSL Program',
        desc: 'កម្មវិធីសិក្សាទ្វេភាសា អង់គ្លេស និងចិន រួមបញ្ចូលគ្នា សម្រាប់កុមារ និងយុវជន',
        image: EcslThumb,
        link: '/ecsl',
        badge: 'Starter - Level 12'
    },
    {
        id: 'ima',
        title: 'អភិវឌ្ឍបញ្ញា IMA',
        titleEn: 'Intelligent Mental-Arithmetic',
        desc: 'កម្មវិធីគណនាលឿន និងបណ្ដុះបណ្ដាលខួរក្បាលផ្នែកខាងស្តាំ សម្រាប់កុមារតូច',
        image: ImaThumb,
        link: '/ima',
        badge: '12 កម្រិតសិក្សា'
    },
    {
        id: 'itpc',
        title: 'ថ្នាក់ត្រៀមតេស្តអន្តរជាតិ',
        titleEn: 'Test Preparation (ITPC)',
        desc: 'ថ្នាក់ត្រៀមប្រឡងអាហារូបករណ៍ និងតេស្តអន្តរជាតិ TOEFL, IELTS, GRE និង JFT',
        image: ItpcThumb,
        link: '/itpc',
        badge: 'TOEFL & IELTS'
    }
];
