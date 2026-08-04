import { BookOpen, Users, Award } from 'lucide-react';

export default function FeaturesSection() {
    return (
        <div className="mt-32">
            <div className="text-center max-w-xl mx-auto mb-16">
                <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider">Features</span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">
                    ហេតុអ្វីជ្រើសរើសការសិក្សានៅ LearnHub?
                </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="group bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:border-indigo-100 hover:shadow-indigo-500/[0.02] transition-all duration-300">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <BookOpen size={20} />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">មេរៀនសម្បូរបែប</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        ទទួលបានឯកសារសិក្សា វីដេអូបង្រៀនកម្រិតច្បាស់ និងលំហាត់អនុវត្តជាក់ស្តែងជារៀងរាល់ថ្ងៃដើម្បីជួយឲ្យការសិក្សារបស់អ្នកកាន់តែប្រសើរ។
                    </p>
                </div>

                {/* Card 2 */}
                <div className="group bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:border-violet-100 hover:shadow-violet-500/[0.02] transition-all duration-300">
                    <div className="w-12 h-12 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <Users size={20} />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">សហគមន៍សិក្សាសកម្ម</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        ពិភាក្សា ដេញដោល និងផ្លាស់ប្តូរបទពិសោធន៍ផ្ទាល់ជាមួយសាស្ត្រាចារ្យ និងមិត្តរួមថ្នាក់របស់អ្នកគ្រប់ពេលដែលអ្នកជួបបញ្ហា។
                    </p>
                </div>

                {/* Card 3 */}
                <div className="group bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:border-emerald-100 hover:shadow-emerald-500/[0.02] transition-all duration-300">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <Award size={20} />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">វិញ្ញាបនបត្រទទួលស្គាល់</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        ទទួលបានវិញ្ញាបនបត្របញ្ជាក់ការសិក្សា និងបញ្ចប់វគ្គសិក្សាភ្លាមៗ ដែលអាចយកទៅប្រើប្រាស់ក្នុងប្រវត្តិរូបសង្ខេបសម្រាប់រកការងារ។
                    </p>
                </div>
            </div>
        </div>
    );
}
