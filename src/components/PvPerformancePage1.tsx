import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar } from 'recharts';
import { keyMetrics, pvHourlyData, facilityDesign } from '../data/reportData';

export default function PvPerformancePage1() {
  return (
    <ReportPage pageNumber={8}>
      <h2 className="section-title">PV 발전 성능 분석 1</h2>

      <h3 className="subsection-title">PV 설비 성능</h3>
      <div className="metric-grid">
        <MetricCard label="설치용량" value={keyMetrics.pvCapacity} unit="kW" highlight />
        <MetricCard label="연간발전" value={(keyMetrics.pvGeneration / 1000000).toFixed(2)} unit="M kWh" />
        <MetricCard label="월평균" value={(keyMetrics.pvGeneration / 12 / 1000).toFixed(0)} unit="k kWh" />
        <MetricCard label="시스템효율" value="17.6" unit="%" highlight />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">설치형태</p>
          <p className="font-semibold text-gray-900 mt-1">{facilityDesign.pv.installationType}</p>
        </div>
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">설치각도</p>
          <p className="font-semibold text-gray-900 mt-1">{facilityDesign.pv.angle}°</p>
        </div>
      </div>

      <div className="chart-card avoid-break">
        <div className="chart-title">POA 일사량 및 PV 출력</div>
        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={pvHourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="hour" fontSize={12} />
            <YAxis yAxisId="left" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Bar yAxisId="left" dataKey="poaIrradiance" fill="#dbeafe" />
            <Line yAxisId="right" type="monotone" dataKey="pvOutput" stroke="#313DB8" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">시간별 시스템 효율</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={pvHourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="hour" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Line type="monotone" dataKey="systemEfficiency" stroke="#313DB8" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-comment mt-6">
        {keyMetrics.pvCapacity}kW PV 설비로 연간 {(keyMetrics.pvGeneration / 1000000).toFixed(1)}M kWh 발전 가능. 산업단지 전력소비량의 약 45% 대응 가능.
      </div>
    </ReportPage>
  );
}
