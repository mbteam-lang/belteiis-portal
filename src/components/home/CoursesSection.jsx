import { useState, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { Search, BookOpen, Clock, Bookmark, ArrowUpRight } from 'lucide-react';

const FALLBACK_CATEGORIES = [
    { id: 1, name: 'Web Development' },
    { id: 2, name: 'Mobile Development' },
    { id: 3, name: 'UI/UX Design' }
];

const FALLBACK_COURSES = [
    {
        id: 1,
        title: 'Learn React JS from Scratch',
        description: 'A comprehensive guide to modern React including hooks, state management, and routing.',
        price: 29.99,
        discount_percentage: 20,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
        category: { name: 'Web Development' },
        lessons_count: 12,
        duration: '18 ម៉ោង'
    },
    {
        id: 2,
        title: 'Flutter & Dart: Cross-Platform Mobile Apps',
        description: 'Build gorgeous native iOS and Android apps using a single code base with Flutter.',
        price: 49.99,
        discount_percentage: 10,
        thumbnail: 'https://images.unsplash.com/photo-1617042375876-a13e36732a04?w=800&q=80',
        category: { name: 'Mobile Development' },
        lessons_count: 18,
        duration: '26 ម៉ោង'
    },
    {
        id: 3,
        title: 'UI/UX Design Masterclass',
        description: 'Master wireframing, prototyping, and modern design principles in Figma.',
        price: 39.99,
        discount_percentage: 15,
        thumbnail: 'https://images.unsplash.com/photo-1561070791-26c113006238?w=800&q=80',
        category: { name: 'UI/UX Design' },
        lessons_count: 10,
        duration: '14 ម៉ោង'
    }
];

export default function CoursesSection({ auth, courses = [], categories = [] }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const displayCategories = useMemo(() => {
        return categories.length > 0 ? categories : FALLBACK_CATEGORIES;
    }, [categories]);

    const displayCourses = useMemo(() => {
        const source = courses.length > 0 ? courses : FALLBACK_COURSES;
        return source.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (course.description && course.description.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesCategory = selectedCategory === 'all' ||
                (course.category && String(course.category.id || course.category.name) === String(selectedCategory));

            return matchesSearch && matchesCategory;
        });
    }, [courses, searchQuery, selectedCategory]);

    return (
        <div className="mt-28 space-y-8" id="courses">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                        ស្វែងរកវគ្គសិក្សារបស់យើង
                    </h2>
                    <p className="text-slate-400 text-xs mt-1.5 font-medium uppercase tracking-wider">
                        Explore Our Core Digital Programs
                    </p>
                </div>

                {/* Search bar */}
                <div className="relative max-w-sm w-full">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                        type="text"
                        placeholder="ស្វែងរកមេរៀន ឬវគ្គសិក្សា..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white border border-slate-200/80 pl-10 pr-4 py-2.5 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-400 text-slate-700 shadow-sm"
                    />
                </div>
            </div>

            {/* Category filter tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === 'all'
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                            : 'bg-white border border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
                        }`}
                >
                    ទាំងអស់
                </button>
                {displayCategories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(String(cat.id || cat.name))}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${String(selectedCategory) === String(cat.id || cat.name)
                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                                : 'bg-white border border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
                            }`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Course Cards Grid */}
            {displayCourses.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                    {displayCourses.map(course => {
                        const finalPrice = course.discount_percentage > 0
                            ? (course.price * (1 - course.discount_percentage / 100)).toFixed(2)
                            : parseFloat(course.price).toFixed(2);

                        return (
                            <div
                                key={course.id}
                                className="group  border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                            >
                                {/* Thumbnail frame */}
                                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
                                    <img
                                        src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80'}
                                        alt={course.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Category Badge overlay */}
                                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-indigo-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/20">
                                        {course.category?.name || 'General'}
                                    </span>
                                    {course.discount_percentage > 0 && (
                                        <span className="absolute top-3 right-3 bg-rose-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                                            -{course.discount_percentage}%
                                        </span>
                                    )}
                                </div>

                                {/* Body */}
                                <div className="p-5 flex flex-col flex-1">
                                    <h3 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors line-clamp-1">
                                        {course.title}
                                    </h3>
                                    <p className="text-slate-400 text-xs mt-2 line-clamp-2 leading-relaxed flex-1">
                                        {course.description || 'ចូលរៀនដើម្បីទទួលបានជំនាញថ្មីៗ និងការអនុវត្តគម្រោងជាក់ស្តែង។'}
                                    </p>

                                    {/* Extras details */}
                                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-semibold shrink-0">
                                        <div className="flex items-center gap-1.5">
                                            <BookOpen size={12} />
                                            <span>{course.lessons_count || 12} មេរៀន</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={12} />
                                            <span>{course.duration || '24 ម៉ោង'}</span>
                                        </div>
                                    </div>

                                    {/* Pricing / Join Action */}
                                    <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-100 shrink-0">
                                        <div>
                                            {course.discount_percentage > 0 && (
                                                <span className="text-[10px] line-through text-slate-400 block">
                                                    ${parseFloat(course.price).toFixed(2)}
                                                </span>
                                            )}
                                            <span className="text-base font-extrabold text-slate-900">
                                                {parseFloat(finalPrice) === 0 ? 'Free' : `$${finalPrice}`}
                                            </span>
                                        </div>

                                        <Link
                                            href={auth.user ? route('dashboard') : route('register')}
                                            className="inline-flex items-center gap-1 bg-slate-950 text-white text-[11px] font-bold px-3.5 py-2 rounded-lg hover:bg-indigo-600 active:scale-[0.98] transition-all"
                                        >
                                            ចូលរៀន
                                            <ArrowUpRight size={12} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center max-w-md mx-auto">
                    <Bookmark className="mx-auto text-slate-300 mb-3" size={32} />
                    <h3 className="font-bold text-slate-800 text-sm">មិនស្វែងរកឃើញវគ្គសិក្សា</h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                        សូមព្យាយាមស្វែងរកពាក្យផ្សេង ឬផ្លាស់ប្តូរការជ្រើសរើសប្រភេទវគ្គសិក្សាម្តងទៀត។
                    </p>
                </div>
            )}
        </div>
    );
}
