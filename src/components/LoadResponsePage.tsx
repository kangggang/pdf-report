import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from 'recharts';
import { keyMetrics, hourlyLoadData, pvHourlyData, projectInfo } from '../data/reportData';

export default function LoadResponsePage() {
  const loadResponseData = hourlyLoadData.map((item, idx) => ({
    ...item,
    pvOutput: pvHourlyData[idx].pvOutput,
  }));

  const peakReductionData = [
    { label: '적용 전', demand: projectInfo.peakDemandPower },
    { label: '적용 후', demand: projectInfo.peakDemandPower * (1 - keyMetrics.peakReductionRate / 100) },
  ];

  return (
    <ReportPage pageNumber={10}>
      <h2 className="section-title">부하 대응 분석</h2>

      <h3 className="subsection-title">주요 성능 지표</h3>
      <div className="metric-grid">
        <MetricCard label="에너지자립률" value={keyMetrics.energyIndependence} unit="%" highlight />
        <MetricCard label="자가소비율" value={keyMetrics.selfConsumptionRate} unit="%" />
        <MetricCard label="피크절감률" value={keyMetrics.peakReductionRate} unit="%" highlight />
        <MetricCard label="월평균절감액" value="23.3" unit="M원" />
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">시간별 부하 대비 PV 발전량</div>
        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={loadResponseData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="hour" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Bar dataKey="load" fill="#fecaca" />
            <Line type="monotone" dataKey="pvOutput" stroke="#313DB8" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">피크 절감 효과</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={peakReductionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Bar dataKey="demand" fill="#313DB8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-comment mt-6">
        PV + ESS 적용으로 최대수요전력 {keyMetrics.peakReductionRate}% 절감 예상. 주간 발전량으로 전력 부하의 32.5% 직접 대응 가능.
      </div>
    </ReportPage>
  );
}
