'use client'
import React, { useState, useEffect, useMemo } from 'react'
import useCardTitleActions from '@/hooks/useCardTitleActions'
import CardLoader from '@/components/shared/CardLoader'
import { visitorChartOption } from '@/utils/chartsLogic/visitorChartOptionVcr'
import { FiMaximize2, FiMinimize2 } from 'react-icons/fi'
import { Activity } from 'lucide-react'
import dynamic from 'next/dynamic'
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false })

const VisitorsChartVcr = ({ dailyReportsData }) => {
    const chartOptions = visitorChartOption(dailyReportsData);

    const { totalImpressions, avgVcr } = useMemo(() => {
        const dataArray = Array.isArray(dailyReportsData)
            ? dailyReportsData
            : dailyReportsData?.data || [];
        
        let sumImpressions = 0;
        let sumCompletes = 0;

        dataArray.forEach((item) => {
            sumImpressions += Number(item.impressions) || 0;
            sumCompletes += Number(item.completeViewsVideo) || 0;
        });

        const calculatedVcr = sumImpressions > 0 
            ? ((sumCompletes / sumImpressions) * 100).toFixed(2) + "%"
            : "0.00%";

        return {
            totalImpressions: sumImpressions,
            avgVcr: calculatedVcr,
        };
    }, [dailyReportsData]);

    const formatCompact = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
        if (num >= 1000) return (num / 1000).toFixed(1) + "K";
        return num.toLocaleString();
    };

    const { refreshKey, isRemoved, isExpanded, handleExpand } = useCardTitleActions();
    if (isRemoved) {
        return null;
    }

    return (
        <div style={{ margin: 0, padding: 0 }}>
            <div className={`card leads-overview chart-analytics-card ${isExpanded ? "card-expand" : ""} ${refreshKey ? "card-loading" : ""}`} style={{ marginBottom: 0 }}>
                {/* Header: Title, Top Legend & Expand Button */}
                <div className="chart-card-header">
                    <div className="table-header-left">
                        <div className="table-card-icon">
                            <Activity size={15} />
                        </div>
                        <div>
                            <h3 className="chart-card-title">Impression &amp; VCR</h3>
                            <p className="chart-card-subtitle">Video completion rate and daily impression delivery</p>
                        </div>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                        <div className="chart-top-legend">
                            <span className="chart-top-legend-item">
                                <span className="chart-legend-dot impressions" />
                                <span>Impressions</span>
                            </span>
                            <span className="chart-top-legend-item">
                                <svg className="chart-legend-line-icon" width="18" height="12" viewBox="0 0 18 12" fill="none">
                                    <line x1="0" y1="6" x2="18" y2="6" stroke="#10b981" strokeWidth="2" />
                                    <circle cx="9" cy="6" r="3" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                                </svg>
                                <span>VCR (%)</span>
                            </span>
                        </div>
                        <button
                            type="button"
                            className="chart-expand-btn"
                            onClick={handleExpand}
                            title={isExpanded ? "Minimize Graph" : "Expand Graph Fullscreen"}
                        >
                            {isExpanded ? <FiMinimize2 size={13} /> : <FiMaximize2 size={13} />}
                            <span>{isExpanded ? "Minimize" : "Expand"}</span>
                        </button>
                    </div>
                </div>

                {/* Axis Labels on Top of Chart */}
                <div className="chart-axis-headers-row">
                    <span className="chart-axis-header impressions">Impressions</span>
                    <span className="chart-axis-header vcr">VCR (%)</span>
                </div>

                {/* Chart Area */}
                <div className="chart-canvas-wrapper">
                    <ReactApexChart
                        key={`visitors-chart-vcr-${isExpanded ? "expanded" : "normal"}`}
                        type='area'
                        options={chartOptions}
                        series={chartOptions.series}
                        height={isExpanded ? 580 : 440}
                    />
                </div>

                {/* Bottom Summary Badges / Pills */}
                <div className="chart-summary-pills-row">
                    <div className="chart-summary-pill impressions">
                        <span className="pill-dot impressions">●</span>
                        <span className="pill-label">Impressions</span>
                        <span className="pill-value">{formatCompact(totalImpressions)}</span>
                    </div>
                    <div className="chart-summary-pill vcr">
                        <svg className="pill-line-icon" width="18" height="12" viewBox="0 0 18 12" fill="none">
                            <line x1="0" y1="6" x2="18" y2="6" stroke="#10b981" strokeWidth="2" />
                            <circle cx="9" cy="6" r="3" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                        </svg>
                        <span className="pill-label">Avg. VCR</span>
                        <span className="pill-value">{avgVcr}</span>
                    </div>
                </div>

                <CardLoader refreshKey={refreshKey} />
            </div>
        </div>
    )
}

export default VisitorsChartVcr