import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { facilityDesign, keyMetrics } from '../data/reportData';

export default function FacilityDesignPage() {
  const facilityComposition = [
    { name: 'PV', value: keyMetrics.pvCapacity },
    { name: 'PVT', value: keyMetrics.pvtCapacity },
  ];

  const colors = ['#313DB8', '#7dd3fc'];

  return (
    <ReportPage pageNumber={7}>
      <h2 className="section-title">재생에너지 설비 구성 및 운영 전략</h2>

      <h3 className="subsection-title">발전 설비 구성</h3>
      <div className="metric-grid">
        <MetricCard label="PV용량" value={keyMetrics.pvCapacity} unit="kW" highlight />
        <MetricCard label="PVT용량" value={keyMetrics.pvtCapacity} unit="kW" />
        <MetricCard label="총용량" value={keyMetrics.pvCapacity + keyMetrics.pvtCapacity} unit="kW" />
        <MetricCard label="ESS용량" value={keyMetrics.essCapacity} unit="kWh" highlight />
        <MetricCard label="PCS용량" value={keyMetrics.pcsCapacity} unit="kW" />
        <MetricCard label="ST" value="미적용" unit="" />
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">발전 설비 구성 비중</div>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={facilityComposition}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry: any) => `${entry.name} ${(entry.value / (keyMetrics.pvCapacity + keyMetrics.pvtCapacity) * 100).toFixed(0)}%`}
              outerRadius={70}
              fill="#8884d8"
              dataKey="value"
            >
              {colors.map((color, index) => (
                <Cell key={`cell-${index}`} fill={color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title mt-6">PV 설계 사양</h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">설치형태</p>
          <p className="font-semibold text-gray-900 mt-1">{facilityDesign.pv.installationType}</p>
        </div>
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">설치각도</p>
          <p className="font-semibold text-gray-900 mt-1">{facilityDesign.pv.angle}°</p>
        </div>
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">설치면적</p>
          <p className="font-semibold text-gray-900 mt-1">{facilityDesign.pv.area.toLocaleString()} ㎡</p>
        </div>
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">변환효율</p>
          <p className="font-semibold text-gray-900 mt-1">{facilityDesign.pv.efficiency}%</p>
        </div>
      </div>

      <h3 className="subsection-title">ESS 운영 전략</h3>
      <div className="space-y-2 text-sm">
        <div>① 주간 PV 충전 → 야간/피크 시간대 방전</div>
        <div>② SOC 20~90% 범위 유지로 배터리 수명 연장</div>
        <div>③ 피크시간대 집중 방전으로 최대수요전력 절감</div>
        <div>④ 자가소비 우선, 잉여전력 PPA 연계</div>
      </div>
    </ReportPage>
  );
}
