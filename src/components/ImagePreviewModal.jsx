import React, { useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';

/**
 * Reusable Image Preview Modal component.
 * @param {string|null} image - Image URL/path to preview. If null, modal won't render.
 * @param {function} onClose - Callback function to close the modal.
 * @param {string} alt - Alt text for the preview image.
 */
export default function ImagePreviewModal({ image, onClose, alt = "Image Preview" }) {
    useEffect(() => {
        if (!image) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose?.();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [image, onClose]);

    if (!image) return null;

    return (
        <div 
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300 animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="relative max-w-4xl max-h-[90vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Close preview"
                >
                    <CloseIcon style={{ fontSize: '22px' }} />
                </button>
                <img 
                    src={image} 
                    alt={alt} 
                    className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                />
            </div>
        </div>
    );
}
