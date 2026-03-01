import React from 'react';

const Button = ({ variant = 'primary', disabled, children, className = "", ...props }) => {

    const baseStyles = "px-6 py-2.5 rounded-full font-semibold transition-all duration-300 focus:ring-4 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300",
        secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300 focus:ring-slate-100",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-300"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;