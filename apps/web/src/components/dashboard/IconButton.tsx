import React from 'react'

const IconButton = ({ label, children, onClick, className = '' }: {
    label: string;
    children: React.ReactNode;
    onClick?: () => void;
    className?: string
}) => {
    return (
        <button type="button" aria-label={label} title={label} onClick={onClick} className={`icon-button ${className}`}>
            {children}
        </button>
    )
}

export default IconButton
