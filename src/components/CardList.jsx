import React from 'react';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

/**
 * Reusable CardList component for Program listing pages.
 * Pixel-perfect mobile styling with white thumbnail container, scaled typography, and circular arrow button.
 */
export default function CardList({
    image,
    title,
    description,
    onClick,
    color = "bg-[#5DC761]",
    size = 'md', // Supported sizes: 'sm' | 'md' | 'lg'
    className = ''
}) {
    // Extract hex color from data string (e.g. "bg-[#5DC761] bg-opacity-30" -> "#5DC761")
    const extractHexColor = (colorStr) => {
        if (!colorStr) return null;
        const match = colorStr.match(/#([0-9a-fA-F]{3,6})/);
        return match ? `#${match[1]}` : null;
    };

    // Convert hex color to rgba with 10% opacity
    const hexToRgba = (hex, opacity = 0.1) => {
        if (!hex) return `rgba(4, 106, 56, ${opacity})`;
        let cleanHex = hex.replace('#', '');
        if (cleanHex.length === 3) {
            cleanHex = cleanHex.split('').map(c => c + c).join('');
        }
        const num = parseInt(cleanHex, 16);
        const r = (num >> 16) & 255;
        const g = (num >> 8) & 255;
        const b = num & 255;
        return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    };

    const hexColor = extractHexColor(color) || '#046A38';
    const bg10Color = hexToRgba(hexColor, 0.1);

    // Dynamic icon font sizing based on card size
    const iconFontSize = size === 'sm' ? '11px' : size === 'lg' ? '16px' : '13px';

    return (
        <div
            onClick={onClick}
            style={{
                borderLeftColor: hexColor,
                borderLeftWidth: '5px',
                borderLeftStyle: 'solid',
                backgroundColor: 'white',
            }}
            className={`group mt-2 md:mt-4 flex items-center gap-2 md:gap-4 p-5 sm:p-3 rounded  cursor-pointer  ${className}`}
        >
            {/* Image Thumbnail Box */}
            {image && (
                <div
                    className={`flex-shrink-0 rounded overflow-hidden bg-white p-1.5 flex items-center justify-center shadow-sm ${size === 'sm'
                        ? 'w-12 h-12 sm:w-16 sm:h-16'
                        : size === 'lg'
                            ? 'w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28'
                            : 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20'
                        }`}
                >
                    <img
                        src={image}
                        alt={typeof title === 'string' ? title : "Program Thumbnail"}
                        className="w-full h-full object-contain rounded group-hover:scale-105 transition-transform duration-300"
                    />
                </div>
            )}

            {/* Content Area */}
            <div className="flex-grow min-w-0 px-1 sm:px-2">
                <h3
                    className={`font-semibold text-[#4A5568] sm:text-[#757575] leading-snug break-words ${size === 'sm'
                        ? 'text-xs sm:text-sm'
                        : size === 'lg'
                            ? 'text-base sm:text-lg md:text-xl font-bold'
                            : 'text-sm sm:text-base md:text-lg'
                        }`}
                >
                    {title}
                </h3>
                {description && (
                    <p
                        className={`text-gray-500 font-normal leading-relaxed ${size === 'sm'
                            ? 'text-[11px] sm:text-xs mt-0.5 line-clamp-1'
                            : size === 'lg'
                                ? 'text-sm sm:text-base mt-1.5 line-clamp-3'
                                : 'text-xs sm:text-sm mt-1 line-clamp-2'
                            }`}
                    >
                        {description}
                    </p>
                )}
            </div>

            
        </div>
    );
}