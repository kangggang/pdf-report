import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import DataTable from './DataTable';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar } from 'recharts';
import { economicConditions, cashflowData } from '../data/reportData';

export default function EconomicAnalysisPage() {
  const conditionData = [
    { parameter: '분석기간', value: economicConditions.analysisYear, unit: '년' },
    { parameter: '할인율', value: economicConditions.discountRate, unit: '%' },
    { parameter: '전력요금', value: economicConditions.electricityRate, unit: '원/kWh' },
    { parameter: 'CAPEX', value: (economicConditions.capex / 1000000000).toFixed(1), unit: 'B원' },
    { parameter: 'OPEX', value: (economicConditions.opex / 1000000).toFixed(0), unit: 'M원' },
  ];

  const econColumns = [
    { key: 'parameter', label: '항목' },
    { key: 'value', label: '값' },
    { key: 'unit', label: '단위' },
  ];

  return (
    <ReportPage
      pageNumber={12}
      sidebarTitle="경제성 분석"
      sidebarContent="초기 투자비용, 운영비, 절감액, 할인율 등 을 고려한 NPV, IRR, 회수기간 등의 경제성 지표 분석"
    >
      <h2 className="section-title">경제성 분석 (1/2)</h2>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        분석 조건</h3>
      <div className="card">
        <DataTable columns={econColumns} data={conditionData} />
      </div>

      <h3 className="subsection-title mt-6">
        <span className="subsection-badge">2</span>
        경제성 평가 결과</h3>
      <div className="metric-grid">
        <MetricCard label="NPV" value="430" unit="M원" highlight />
        <MetricCard label="IRR" value="8.2" unit="%" />
        <MetricCard label="회수기간" value="7.8" unit="년" highlight />
        <MetricCard label="20년절감액" value="2,648" unit="M원" />
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">연도별 현금흐름</div>
        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={cashflowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="year" fontSize={12} interval={3} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => (v / 1000000).toFixed(0) + 'M'} />
            <Bar dataKey="netCashflow" fill="#dbeafe" />
            <Line type="monotone" dataKey="cumulativeCashflow" stroke="#313DB8" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">누적 현금흐름</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={cashflowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="year" fontSize={12} interval={3} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => (v / 1000000000).toFixed(2) + 'B'} />
            <Line type="monotone" dataKey="cumulativeCashflow" stroke="#313DB8" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="alert alert-success mt-6">
        <p className="alert-description">
          NPV 430M원, IRR 8.2%, 회수기간 7.8년으로 충분한 경제성 확보. 20년 누적 절감액 2,648M원 예상.
        </p>
      </div>
    </ReportPage>
  );
}
