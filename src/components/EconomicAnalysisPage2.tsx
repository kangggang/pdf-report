import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import DataTable from './DataTable';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function EconomicAnalysisPage2() {
  const monthlyMetrics = [
    { month: '1월', revenue: 45.2, cost: 8.5, profit: 36.7, cumulative: 36.7 },
    { month: '2월', revenue: 42.8, cost: 8.2, profit: 34.6, cumulative: 71.3 },
    { month: '3월', revenue: 48.1, cost: 8.6, profit: 39.5, cumulative: 110.8 },
    { month: '4월', revenue: 52.3, cost: 8.9, profit: 43.4, cumulative: 154.2 },
    { month: '5월', revenue: 56.7, cost: 9.2, profit: 47.5, cumulative: 201.7 },
    { month: '6월', revenue: 58.4, cost: 9.4, profit: 49.0, cumulative: 250.7 },
    { month: '7월', revenue: 61.2, cost: 9.6, profit: 51.6, cumulative: 302.3 },
    { month: '8월', revenue: 59.8, cost: 9.5, profit: 50.3, cumulative: 352.6 },
    { month: '9월', revenue: 54.1, cost: 9.1, profit: 45.0, cumulative: 397.6 },
    { month: '10월', revenue: 48.6, cost: 8.8, profit: 39.8, cumulative: 437.4 },
    { month: '11월', revenue: 43.2, cost: 8.4, profit: 34.8, cumulative: 472.2 },
    { month: '12월', revenue: 40.5, cost: 8.1, profit: 32.4, cumulative: 504.6 },
  ];

  const investmentStructure = [
    { component: 'PV 설비', ratio: 45, amount: 2250 },
    { component: 'ESS 설비', ratio: 35, amount: 1750 },
    { component: 'SMA/통신', ratio: 12, amount: 600 },
    { component: '설치/인허', ratio: 8, amount: 400 },
  ];

  const monthlyColumns = [
    { key: 'month', label: '월' },
    { key: 'revenue', label: '수익(M원)', render: (v: number) => v.toFixed(1) },
    { key: 'profit', label: '순이익(M원)', render: (v: number) => v.toFixed(1) },
    { key: 'cumulative', label: '누적(M원)', render: (v: number) => v.toFixed(1) },
  ];

  const investmentColumns = [
    { key: 'component', label: '구성요소' },
    { key: 'ratio', label: '비율(%)', render: (v: number) => v + '%' },
    { key: 'amount', label: '금액(M원)' },
  ];

  return (
    <ReportPage
      pageNumber={13}
      sidebarTitle="경제성 심화분석"
      sidebarContent="월별 수익/비용, 투자 구성, 편익 분석 등을 통한 상세한 재무 분석 및 의사결정 자료"
    >
      <h2 className="section-title">경제성 분석 (2/2)</h2>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        월별 재무 성과 (첫 해)
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={monthlyMetrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" fontSize={11} />
            <YAxis yAxisId="left" fontSize={11} />
            <YAxis yAxisId="right" orientation="right" fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Bar yAxisId="left" dataKey="profit" fill="#313DB8" radius={[4, 4, 0, 0]} name="월순이익" />
            <Line yAxisId="right" type="monotone" dataKey="cumulative" stroke="#7dd3fc" strokeWidth={2} dot={false} name="누적이익" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">2</span>
        월별 수익 현황
      </h3>
      <div className="card">
        <DataTable columns={monthlyColumns} data={monthlyMetrics.slice(0, 6)} />
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">3</span>
        연간 수익 구성 (M원)
      </h3>
      <div className="metric-grid">
        <MetricCard label="전기료절감" value="280.5" unit="M원" highlight />
        <MetricCard label="기본요금절감" value="84.2" unit="M원" />
        <MetricCard label="REC 판매" value="125.3" unit="M원" highlight />
        <MetricCard label="효율성 수익" value="14.0" unit="M원" />
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">4</span>
        초기 투자 구성
      </h3>
      <div className="card">
        <DataTable columns={investmentColumns} data={investmentStructure} />
      </div>

      <div className="analysis-comment">
        초기투자 5,000M원 대비 연간 순이익 504.6M원으로 회수기간 7.8년. 20년 누적 절감액 2,648M원 달성 예상. 정부지원 및 REC 판매로 초기 투자 부담 경감 가능.
      </div>
    </ReportPage>
  );
}
