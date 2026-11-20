'use client'
import React from 'react'

const PageHeader = ({ children }) => {
    if (!children) return null;

    return (
        <div className="page-header-actions" style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
            <div className="page-header-right d-flex align-items-center gap-2">
                {children}
            </div>
        </div>
    );
};

export default PageHeader;
