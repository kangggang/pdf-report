import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { projectInfo, keyMetrics, hourlyLoadData, monthlyConsumptionData } from '../data/reportData';

export default function LoadAnalysisSummaryPage() {
  return (
    <ReportPage
      pageNumber={4}
      sidebarTitle="산단 부하분석"
      sidebarContent="산업단지 내 선택 사업장의 전력 사용 패턴을 분석하고 시간대별, 월별 전력 수요 변동 현황 파악"
    >
      <h2 className="section-title">산단 부하분석 요약</h2>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        에너지 소비 현황
      </h3>
      <div className="metric-grid">
        <MetricCard label="대상사업장" value={projectInfo.selectedBuildings} unit="개" />
        <MetricCard label="연간 소비" value={(keyMetrics.energyConsumption / 1000000).toFixed(1)} unit="M kWh" highlight />
        <MetricCard label="월평균" value={(keyMetrics.energyConsumption / 12 / 1000000).toFixed(2)} unit="M kWh" />
        <MetricCard label="최대수요" value={projectInfo.peakDemandPower} unit="kW" highlight />
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">2</span>
        24시간 평균 전력부하
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={hourlyLoadData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hour" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Line type="monotone" dataKey="load" stroke="#313DB8" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">3</span>
        월별 전력사용량
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyConsumptionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => (v / 1000000).toFixed(1) + 'M'} />
            <Bar dataKey="consumption" fill="#313DB8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-comment">
        연간 전력사용량 {(keyMetrics.energyConsumption / 1000000).toFixed(1)}M kWh, 최대수요전력 {projectInfo.peakDemandPower.toLocaleString()}kW. 여름과 겨울 냉난방 부하로 계절 변동이 뚜렷함.
      </div>
    </ReportPage>
  );
}
