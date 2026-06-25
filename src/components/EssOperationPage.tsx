import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import DataTable from './DataTable';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { essOperationData, facilityDesign } from '../data/reportData';

export default function EssOperationPage() {
  const chargeDischargeData = essOperationData.map(item => ({
    ...item,
    chargeDisplay: item.charge,
    dischargeDisplay: -item.discharge,
  }));

  const efficiencyMetrics = [
    { metric: '충방전 효율', value: 94.5, unit: '%' },
    { metric: '왕복 효율(RTE)', value: 89.2, unit: '%' },
    { metric: '월간 사이클 수', value: 15.3, unit: '회' },
    { metric: '용량 유지율', value: 98.7, unit: '%' },
    { metric: '피크절감 효과', value: 18.4, unit: '%' },
    { metric: '계통전력 절감', value: 800, unit: 'kWh/월' },
  ];

  const efficiencyColumns = [
    { key: 'metric', label: '항목' },
    { key: 'value', label: '수치', render: (v: number) => v.toLocaleString() },
    { key: 'unit', label: '단위' },
  ];

  return (
    <ReportPage
      pageNumber={11}
      sidebarTitle="ESS 운영분석"
      sidebarContent="에너지저장시스템의 충방전 패턴, SOC 운영 범위, 효율성 및 성능 분석을 통한 최적 운영 전략 수립"
    >
      <h2 className="section-title">ESS 운영 분석</h2>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        운영 사양
      </h3>
      <div className="metric-grid">
        <MetricCard label="ESS용량" value={facilityDesign.ess.capacity} unit="kWh" highlight />
        <MetricCard label="PCS용량" value={facilityDesign.ess.pcsCapacity} unit="kW" />
        <MetricCard label="최소SOC" value="20" unit="%" />
        <MetricCard label="최대SOC" value="90" unit="%" highlight />
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">2</span>
        SOC 운영 패턴
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={essOperationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hour" fontSize={11} />
            <YAxis fontSize={11} domain={[0, 100]} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Line type="monotone" dataKey="soc" stroke="#313DB8" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">3</span>
        시간별 충방전 패턴
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chargeDischargeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hour" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => Math.abs(v).toLocaleString() + ' kWh'} />
            <Bar dataKey="chargeDisplay" fill="#bae6fd" name="충전" />
            <Bar dataKey="dischargeDisplay" fill="#fecaca" name="방전" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">4</span>
        운영 효율성 지표
      </h3>
      <div className="card">
        <DataTable columns={efficiencyColumns} data={efficiencyMetrics} />
      </div>

      <div className="analysis-comment">
        주간 PV 충전으로 야간/피크 시간대 방전. SOC 20~90% 범위 안정적 운영으로 배터리 수명 10년 이상 확보. 연간 계통전력 9,600kWh 절감.
      </div>
    </ReportPage>
  );
}
