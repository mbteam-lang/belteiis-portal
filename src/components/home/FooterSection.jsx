import { GraduationCap, Mail, Phone, Send, Globe, MapPin } from 'lucide-react';

export default function FooterSection({ laravelVersion, phpVersion, contacts = [] }) {
    // Return the correct icon based on contact type
    const getContactIcon = (type) => {
        switch (type) {
            case 'email':
                return <Mail size={13} className="text-slate-400" />;
            case 'phone':
                return <Phone size={13} className="text-slate-400" />;
            case 'telegram':
                return <Send size={11} className="text-sky-500 fill-sky-500" />;
            case 'facebook':
                return (
                    <svg className="w-3 h-3 text-blue-600 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                );
            case 'website':
                return <Globe size={11} className="text-teal-600" />;
            case 'address':
                return <MapPin size={11} className="text-rose-500" />;
            default:
                return <Mail size={13} className="text-slate-400" />;
        }
    };

    return (
        <footer className="bg-white border-t border-slate-200/80 mt-auto relative z-10 font-sans">
            <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-400 text-xs font-medium">
                
                {/* Brand and Copyright info */}
                <div className="flex items-center gap-2">
                    <div className="bg-slate-100 p-2 rounded-lg text-slate-600">
                        <GraduationCap size={16} />
                    </div>
                    <span>
                        © 2026 LearnHub LMS • Built with Laravel v{laravelVersion} (PHP v{phpVersion})
                    </span>
                </div>
                
                {/* Dynamically configured contacts array */}
                {contacts && contacts.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 text-[11px]">
                        {contacts.map((item, index) => {
                            const isLink = ['telegram', 'facebook', 'website'].includes(item.type);
                            
                            if (isLink) {
                                return (
                                    <a 
                                        key={index}
                                        href={item.value.startsWith('http') ? item.value : `https://${item.value}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="inline-flex items-center gap-1 bg-slate-50 text-slate-700 px-2 py-0.5 rounded-md border border-slate-100 hover:bg-slate-100/50 transition font-bold"
                                        title={item.label || item.type}
                                    >
                                        {getContactIcon(item.type)}
                                        {item.label || item.type}
                                    </a>
                                );
                            }

                            return (
                                <span key={index} className="flex items-center gap-1" title={item.label}>
                                    {getContactIcon(item.type)}
                                    <span className="font-semibold text-slate-700">{item.value}</span>
                                    {item.label && <span className="text-[10px] text-slate-400">({item.label})</span>}
                                </span>
                            );
                        })}
                    </div>
                )}

                {/* Footer quick links */}
                <div className="flex gap-6 text-slate-500">
                    <a href="#privacy" className="hover:text-indigo-650 transition-colors">គោលការណ៍ឯកជនភាព</a>
                    <a href="#terms" className="hover:text-indigo-650 transition-colors">លក្ខខណ្ឌប្រើប្រាស់</a>
                    <a href="#help" className="hover:text-indigo-650 transition-colors">ជំនួយ និងគាំទ្រ</a>
                </div>
            </div>
        </footer>
    );
}
