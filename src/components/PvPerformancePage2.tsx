import ReportPage from './ReportPage';
import DataTable from './DataTable';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { pvMonthlyData, monthlyMetrics, annualMetrics } from '../data/reportData';

export default function PvPerformancePage2() {
  const monthlyMetricsColumns = [
    { key: 'month', label: '월' },
    { key: 'consumption', label: '부하(kWh)', render: (v: number) => (v / 1000000).toFixed(2) + 'M' },
    { key: 'generation', label: '발전(kWh)', render: (v: number) => (v / 1000).toFixed(0) + 'k' },
    { key: 'selfConsumption', label: '자가소비(kWh)', render: (v: number) => (v / 1000).toFixed(0) + 'k' },
  ];

  const annualMetricsColumns = [
    { key: 'metric', label: '지표' },
    { key: 'value', label: '수치', render: (v: number) => v.toLocaleString('ko-KR', { maximumFractionDigits: 1 }) },
    { key: 'unit', label: '단위' },
  ];

  return (
    <ReportPage pageNumber={9}>
      <h2 className="section-title">PV 발전 성능 분석 2</h2>

      <div className="chart-card avoid-break">
        <div className="chart-title">월별 PV 발전량 / 부하 비교</div>
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={pvMonthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis yAxisId="left" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => (v / 1000000).toFixed(1) + 'M'} />
            <Bar yAxisId="left" dataKey="pvGeneration" fill="#dbeafe" name="발전" />
            <Bar yAxisId="left" dataKey="load" fill="#fecaca" name="부하" />
            <Line yAxisId="right" type="monotone" dataKey="poaIrradiance" stroke="#9ca3af" strokeWidth={1} dot={false} name="POA" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title mt-6">월별 발전 현황</h3>
      <div className="card">
        <DataTable columns={monthlyMetricsColumns} data={monthlyMetrics.slice(0, 6)} />
      </div>

      <h3 className="subsection-title mt-6">연간 성능 지표</h3>
      <div className="card">
        <DataTable columns={annualMetricsColumns} data={annualMetrics.slice(0, 5)} />
      </div>

      <div className="analysis-comment mt-6">
        월별 발전 성능 분석 결과, 하계에 발전량이 높고 자가소비율 86.7%로 주간 작업 시간과 발전 시간 일치도가 높음.
      </div>
    </ReportPage>
  );
}
