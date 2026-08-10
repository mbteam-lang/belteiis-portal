import React from 'react';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

/**
 * Helper to parse schedule strings into title & time
 */
export function parseScheduleSession(rawText, index = 0) {
    if (!rawText) return null;
    if (typeof rawText === 'object') return rawText;

    let title = "";
    let time = "";

    if (rawText.includes(':')) {
        const parts = rawText.split(':');
        title = parts[0].trim();
        time = parts.slice(1).join(':').trim();
    } else {
        const timeMatch = rawText.match(/(\d{1,2}:\d{2}\s*(?:AM|PM|am|pm)?\s*[-–—]\s*\d{1,2}:\d{2}\s*(?:AM|PM|am|pm)?)/i);
        if (timeMatch) {
            time = timeMatch[0];
            title = rawText.replace(timeMatch[0], '').trim() || (index === 0 ? "Morning" : "Afternoon");
        } else {
            title = rawText;
        }
    }

    return { title, time };
}

/**
 * ScheduleCard Component
 * Timeline schedule card with seamless Light and Dark mode support matching BELTEI portal design style
 */
export default function ScheduleCard({
    title = "Monday – Saturday",
    sessions = [],
    className = ""
}) {
    // Determine color theme per session for light & dark mode
    const getSessionTheme = (session, index) => {
        const type = (session.type || session.title || "").toLowerCase();
        
        if (session.color === 'amber' || type.includes('morning') || type.includes('ព្រឹក') || type.includes('上午')) {
            return {
                dotBg: "bg-[#f59e0b] ring-white dark:ring-[#17181A] shadow-[0_0_10px_rgba(245,158,11,0.5)]",
                barBg: "bg-[#f59e0b]",
                titleColor: "text-amber-600 dark:text-[#f59e0b]",
                calTextColorLight: "#d97706",
                calTextColorDark: "#f59e0b"
            };
        }
        
        if (session.color === 'red' || type.includes('afternoon') || type.includes('រសៀល') || type.includes('下午')) {
            return {
                dotBg: "bg-[#ef4444] ring-white dark:ring-[#17181A] shadow-[0_0_10px_rgba(239,68,68,0.5)]",
                barBg: "bg-[#ef4444]",
                titleColor: "text-red-600 dark:text-[#ef4444]",
                calTextColorLight: "#dc2626",
                calTextColorDark: "#ef4444"
            };
        }

        if (session.color === 'sky' || session.color === 'blue' || type.includes('evening') || type.includes('ល្ងាច') || type.includes('晚上')) {
            return {
                dotBg: "bg-[#0284c7] dark:bg-[#38bdf8] ring-white dark:ring-[#17181A] shadow-[0_0_10px_rgba(56,189,248,0.5)]",
                barBg: "bg-[#0284c7] dark:bg-[#38bdf8]",
                titleColor: "text-[#0284c7] dark:text-[#38bdf8]",
                calTextColorLight: "#0284c7",
                calTextColorDark: "#38bdf8"
            };
        }

        const fallbacks = [
            { dotBg: "bg-[#f59e0b] ring-white dark:ring-[#17181A] shadow-[0_0_10px_rgba(245,158,11,0.5)]", barBg: "bg-[#f59e0b]", titleColor: "text-amber-600 dark:text-[#f59e0b]", calTextColorLight: "#d97706", calTextColorDark: "#f59e0b" },
            { dotBg: "bg-[#ef4444] ring-white dark:ring-[#17181A] shadow-[0_0_10px_rgba(239,68,68,0.5)]", barBg: "bg-[#ef4444]", titleColor: "text-red-600 dark:text-[#ef4444]", calTextColorLight: "#dc2626", calTextColorDark: "#ef4444" },
            { dotBg: "bg-[#0284c7] dark:bg-[#38bdf8] ring-white dark:ring-[#17181A] shadow-[0_0_10px_rgba(56,189,248,0.5)]", barBg: "bg-[#0284c7] dark:bg-[#38bdf8]", titleColor: "text-[#0284c7] dark:text-[#38bdf8]", calTextColorLight: "#0284c7", calTextColorDark: "#38bdf8" }
        ];
        return fallbacks[index % fallbacks.length];
    };

    return (
        <div className={`w-full bg-gray-50 dark:bg-[#162038] text-slate-800 dark:text-white rounded-xl p-2 md:p-5 border border-slate-200 dark:border-slate-800/80 ${className}`}>
            {/* Header */}
            <div className="flex items-center gap-2 text-[#0181ca] dark:text-sky-400 mb-4 pb-3 border-b border-sky-100 dark:border-slate-700">
                <span className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-950 flex items-center justify-center flex-shrink-0">
                    <AccessTimeIcon className="!w-4 !h-4" />
                </span>
                <h2 className="md:text-lg text-sm font-semibold">{title}</h2>
            </div>

            {/* Timeline & Sessions Container */}
            <div className="relative pl-2 md:pl-3">
                {/* Vertical Line */}
                {sessions.length > 1 && (
                    <div className="absolute left-[21px] md:left-[27px] top-3.5 bottom-3.5 w-[2px] bg-slate-200 dark:bg-slate-700/60 rounded-full" />
                )}

                {/* Sessions List */}
                <div className="space-y-5 md:space-y-6">
                    {sessions.map((item, idx) => {
                        const session = typeof item === 'string' ? parseScheduleSession(item, idx) : item;
                        if (!session) return null;
                        
                        const theme = getSessionTheme(session, idx);

                        return (
                            <div key={idx} className="relative flex items-center gap-3.5 md:gap-5 group">
                                {/* Bullet Dot with Small Calendar Icon inside */}
                                <div className={`relative z-10 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-white dark:border-[#17181A] ring-2 md:ring-4 ${theme.dotBg}`}>
                                    <CalendarTodayIcon className="!w-3.5 !h-3.5 md:!w-4 md:!h-4 text-white" />
                                </div>
                                
                                {/* Session Title & Time */}
                                <div className="flex flex-col justify-center min-w-0">
                                    <h3 className={`font-semibold text-sm md:text-lg leading-tight ${theme.titleColor}`}>
                                        {session.title}
                                    </h3>
                                    {session.time && (
                                        <p className="text-slate-700 dark:text-slate-200 font-medium text-xs md:text-sm mt-0.5 tracking-wide">
                                            {session.time}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}