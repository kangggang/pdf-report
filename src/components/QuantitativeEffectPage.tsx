import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { keyMetrics, co2ReductionData } from '../data/reportData';

export default function QuantitativeEffectPage() {
  const performanceData = [
    { indicator: 'RE100', value: 45.1 },
    { indicator: '자립률', value: 32.5 },
    { indicator: '자가소비', value: 86.7 },
    { indicator: '피크절감', value: 18.4 },
  ];

  return (
    <ReportPage
      pageNumber={14}
      sidebarTitle="정량적 효과"
      sidebarContent="RE100 달성률, 에너지자립률, 자가소비율, 피크절감률 등 정량적 성과 지표 분석 및 CO2 감축 효과"
    >
      <h2 className="section-title">기타 정량적 효과 분석</h2>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        주요 성과 지표
      </h3>
      <div className="metric-grid">
        <MetricCard label="RE100달성률" value={keyMetrics.re100Achievement} unit="%" />
        <MetricCard label="에너지자립률" value={keyMetrics.energyIndependence} unit="%" highlight />
        <MetricCard label="자가소비율" value={keyMetrics.selfConsumptionRate} unit="%" />
        <MetricCard label="피크절감률" value={keyMetrics.peakReductionRate} unit="%" highlight />
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">주요 성과 지표 비교</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="indicator" fontSize={12} />
            <YAxis fontSize={12} domain={[0, 100]} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => v.toFixed(1) + '%'} />
            <Bar dataKey="value" fill="#313DB8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title mt-6">온실가스 감축</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="metric-card highlight">
          <div className="metric-label">연간 감축량</div>
          <div className="metric-value text-xl">{keyMetrics.co2AnnualReduction}</div>
          <div className="metric-unit">tCO₂eq</div>
        </div>
        <div className="metric-card highlight">
          <div className="metric-label">누적 감축량</div>
          <div className="metric-value text-xl">{(keyMetrics.co2CumulativeReduction / 1000).toFixed(1)}</div>
          <div className="metric-unit">k tCO₂eq</div>
        </div>
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">온실가스 감축 효과</div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={co2ReductionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="year" fontSize={12} interval={4} />
            <YAxis yAxisId="left" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Line yAxisId="left" type="monotone" dataKey="annualReduction" stroke="#313DB8" strokeWidth={1.5} dot={false} name="연간" />
            <Line yAxisId="right" type="monotone" dataKey="cumulativeReduction" stroke="#6b7280" strokeWidth={2} dot={false} name="누적" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="alert alert-success mt-6">
        <p className="alert-description">
          연간 {keyMetrics.co2AnnualReduction} tCO₂eq 감축 (승용차 {Math.round(keyMetrics.co2AnnualReduction * 432)}대 연간 배출량 상당). 20년 누적 {keyMetrics.co2CumulativeReduction.toLocaleString()} tCO₂eq 감축 가능.
        </p>
      </div>
    </ReportPage>
  );
}
