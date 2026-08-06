// src/utils/themeService.js

const THEME_KEY = 'theme';

export const getTheme = () => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme && ['light', 'dark'].includes(savedTheme)) {
        return savedTheme;
    }
    // Default to system preference or light
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
};

export const setTheme = (theme) => {
    const targetTheme = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, targetTheme);

    const root = document.documentElement;
    if (targetTheme === 'dark') {
        root.classList.add('dark');
        document.body.classList.add('dark');
    } else {
        root.classList.remove('dark');
        document.body.classList.remove('dark');
    }

    // Broadcast theme change event for reactive components or webviews
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: targetTheme } }));
    return targetTheme;
};

export const toggleTheme = () => {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    return setTheme(newTheme);
};

// Global Mobile Interoperability Bridge
if (typeof window !== 'undefined') {
    window.setAppTheme = (theme) => setTheme(theme);
    window.toggleAppTheme = () => toggleTheme();
    window.getAppTheme = () => getTheme();
}
