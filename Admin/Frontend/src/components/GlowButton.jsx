import React, { useState } from 'react';

const GlowButton = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  loading = false,
  className = "", 
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const variants = {
    primary: `
      tw-bg-gradient-to-r tw-from-purple-500 tw-to-pink-500
      hover:tw-from-purple-400 hover:tw-to-pink-400
      tw-shadow-sm tw-shadow-purple-500/10 hover:tw-shadow-purple-400/15
    `,
    secondary: `
      tw-bg-gradient-to-r tw-from-gray-700 tw-to-gray-600
      hover:tw-from-gray-600 hover:tw-to-gray-500
      tw-shadow-sm tw-shadow-gray-500/10 hover:tw-shadow-gray-400/15
    `,
    danger: `
      tw-bg-gradient-to-r tw-from-red-500 tw-to-red-600
      hover:tw-from-red-400 hover:tw-to-red-500
      tw-shadow-sm tw-shadow-red-500/10 hover:tw-shadow-red-400/15
    `,
    success: `
      tw-bg-gradient-to-r tw-from-green-500 tw-to-emerald-500
      hover:tw-from-green-400 hover:tw-to-emerald-400
      tw-shadow-sm tw-shadow-green-500/10 hover:tw-shadow-green-400/15
    `,
    Evenuefy: `
      tw-bg-gradient-to-r tw-from-orange-500 tw-to-pink-500
      hover:tw-from-orange-400 hover:tw-to-pink-400
      tw-shadow-sm tw-shadow-pink-500/10 hover:tw-shadow-pink-400/15
    `
  };

  const sizes = {
    small: 'tw-px-4 tw-py-2 tw-text-sm tw-rounded-lg',
    medium: 'tw-px-6 tw-py-3 tw-text-base tw-rounded-xl',
    large: 'tw-px-8 tw-py-4 tw-text-lg tw-rounded-2xl'
  };

  const baseClasses = `
    tw-relative tw-font-semibold tw-text-white tw-transition-all tw-duration-300 tw-ease-out
    tw-group tw-cursor-pointer
    focus:tw-outline-none focus:tw-ring-0
    active:tw-scale-[0.98] disabled:tw-opacity-50 disabled:tw-cursor-not-allowed
    disabled:hover:tw-scale-100 disabled:active:tw-scale-100
  `;

  return (
    <button
      className={`
        ${baseClasses}
        ${sizes[size]}
        ${variants[variant]}
        ${disabled ? 'tw-pointer-events-none' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      style={{
        transform: isPressed && !disabled ? 'scale(0.97)' : 'scale(1)',
        transition: 'transform 0.15s ease-out',
        border: '0',
        outline: '0',
        backgroundColor: 'transparent'
      }}
      {...props}
    >
      {/* Content */}
      <span className="tw-relative tw-flex tw-items-center tw-justify-center tw-gap-2 tw-font-medium">
        {loading && (
          <svg className="tw-animate-spin tw-h-4 tw-w-4" fill="none" viewBox="0 0 24 24">
            <circle className="tw-opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="tw-opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </span>
    </button>
  );
};

export default GlowButton;