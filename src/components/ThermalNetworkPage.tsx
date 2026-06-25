import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { thermalNetworkData } from '../data/reportData';

export default function ThermalNetworkPage() {
  const colors = ['#313DB8', '#7dd3fc', '#bae6fd', '#dbeafe'];

  return (
    <ReportPage pageNumber={14}>
      <h2 className="section-title">Thermal Network 분석</h2>

      <div className="alert alert-warning mb-6">
        <p className="alert-title text-sm">향후 확장 영역</p>
        <p className="alert-description">
          열 부하 분석은 현재 선택 기능으로, 본 분석은 목업 데이터 기반. 향후 실제 난방/냉방 수요 데이터 추가 시 정밀 설계 가능.
        </p>
      </div>

      <h3 className="subsection-title">열 부하 현황 (예시)</h3>
      <div className="metric-grid">
        <MetricCard label="연간 열수요" value="9,480" unit="MWh" />
        <MetricCard label="피크열수요" value="2,880" unit="kW" />
        <MetricCard label="월평균" value="790" unit="MWh" />
        <MetricCard label="공급매칭률" value="65" unit="%" highlight />
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">월별 열 부하 프로파일</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={thermalNetworkData.monthlyHeatLoad}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Bar dataKey="heatLoad" fill="#313DB8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">열원별 공급 비중</div>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={thermalNetworkData.heatSourceDistribution}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry: any) => `${entry.source} ${entry.percentage}%`}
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

      <h3 className="subsection-title mt-6">열원별 설계 (예시)</h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="alert alert-default text-sm">
          <p className="font-semibold">PVT (35%)</p>
          <p className="text-gray-600">태양열 겸용 패널</p>
        </div>
        <div className="alert alert-default text-sm">
          <p className="font-semibold">ST (20%)</p>
          <p className="text-gray-600">태양열 집열기</p>
        </div>
        <div className="alert alert-default text-sm">
          <p className="font-semibold">Heat Pump (30%)</p>
          <p className="text-gray-600">히트펌프</p>
        </div>
        <div className="alert alert-default text-sm">
          <p className="font-semibold">기타 (15%)</p>
          <p className="text-gray-600">가스 보일러 등</p>
        </div>
      </div>

      <p className="text-xs text-gray-500">
        ※ 본 페이지의 열 부하는 예측 시뮬레이션 결과. 실제 대상지의 열 수요 데이터 확보 시 정밀한 설계로 업데이트 예정.
      </p>
    </ReportPage>
  );
}
