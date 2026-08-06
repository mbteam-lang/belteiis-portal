import React from 'react';
import { Link } from 'react-router-dom';

export default function CtaBanner() {
    return (
        <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 relative z-10">
            <div className="relative rounded-3xl bg-blue-500 p-8 sm:p-12 text-white overflow-hidden shadow-xl shadow-blue-500/20">
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
                    <div className="space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-black">
                            ត្រៀមខ្លួនសម្រាប់អនាគតដ៏ភ្លឺស្វាងជាមួយ ប៊ែលធី!
                        </h2>
                        <p className="text-sm text-blue-100 max-w-xl">
                            ទទួលចុះឈ្មោះសិស្សជារៀងរាល់ថ្ងៃ ទាំងថ្នាក់ពេញម៉ោង និងថ្នាក់ភាគម៉ោង
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/esl-tuition"
                            className="bg-white text-blue-600 font-semibold text-sm px-6 py-3.5 rounded-xl hover:bg-blue-50 transition shadow-md"
                        >
                            តារាងថ្លៃសិក្សា
                        </Link>
                        <a
                            href="tel:+85523999999"
                            className="bg-blue-600 text-white font-semibold text-sm px-6 py-3.5 rounded-xl hover:bg-blue-700 border border-white/20 transition"
                        >
                            ទំនាក់ទំនងសាកសួរ
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
