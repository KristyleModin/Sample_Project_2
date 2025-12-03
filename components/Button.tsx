import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1";
  
  const variants = {
    primary: "bg-accent text-white hover:bg-blue-600 focus:ring-blue-500 shadow-sm",
    secondary: "bg-white text-text-primary border border-gray-200 hover:bg-gray-50 focus:ring-gray-200 shadow-sm",
    ghost: "bg-transparent text-text-muted hover:text-text-primary hover:bg-gray-100 focus:ring-gray-200",
    icon: "bg-transparent text-text-muted hover:bg-gray-100 rounded-full p-2"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  const finalClass = `${baseStyles} ${variants[variant]} ${variant !== 'icon' ? sizes[size] : ''} ${className}`;

  return (
    <button className={finalClass} {...props}>
      {children}
    </button>
  );
};

export default Button;
