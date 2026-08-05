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
    

    return (
        <div
            onClick={onClick}
            style={{
                // borderLeftColor: hexColor,
                // borderLeftWidth: '5px',
                borderLeftStyle: 'solid',
                backgroundColor: 'white',
            }}
            className={`group mt-1 md:mt-4 flex items-center gap-2 md:gap-4 p-3  rounded-lg  cursor-pointer  ${className}`}
        >
            {/* Image Thumbnail Box */}
            {image && (
                <div
                    className="w-[85px] h-[85px] md:w-[100px] md:h-[100px] flex-shrink-0 rounded overflow-hidden  flex items-center justify-center  border border-gray-100"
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
                    className="text-[#0180ca] font-semibold leading-snug font-[14px] sm:font-[16px] md:font-[18px] text-sm sm:text-base md:text-lg line-clamp-2"
                >
                    {title}
                </h3>
                {description && (
                    <p
                        className="line-clamp-2 text-[12px] md:text-[16px] text-[#1E293B] mt-1 sm:mt-2"
                    >
                        {description}
                    </p>
                )}
            </div>

            
        </div>
    );
}