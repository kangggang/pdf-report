import ReportPage from './ReportPage';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { monthlyAddressComparison, hourlyAddressProfile, industryStatisticsData } from '../data/reportData';

export default function LoadAnalysisDetailPage() {
  return (
    <ReportPage pageNumber={5}>
      <h2 className="section-title">사업장별/업종별 부하분석</h2>

      <div className="chart-card avoid-break">
        <div className="chart-title">월별 주소별 전력사용량 비교</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlyAddressComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => (v / 1000000).toFixed(1) + 'M'} />
            <Bar dataKey="building1" fill="#dbeafe" />
            <Bar dataKey="building2" fill="#bae6fd" />
            <Bar dataKey="building3" fill="#7dd3fc" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card avoid-break mt-6">
        <div className="chart-title">시간대별 평균 부하 프로파일</div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={hourlyAddressProfile}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="hour" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Line type="monotone" dataKey="building1" stroke="#313DB8" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="building2" stroke="#7dd3fc" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="building3" stroke="#93c5fd" strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title mt-6">업종별 전력사용 통계</h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart layout="vertical" data={industryStatisticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" fontSize={12} />
            <YAxis dataKey="industry" type="category" fontSize={12} width={80} />
            <Tooltip contentStyle={{ fontSize: '12px' }} formatter={(v: any) => (v / 1000000).toFixed(1) + 'M'} />
            <Bar dataKey="consumption" fill="#313DB8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-comment mt-6">
        전기·전자(29.8%)와 금속가공(24.3%)이 전체 소비의 절반 이상 차지. 업종별 부하 패턴이 다양하므로 맞춤형 운영 전략 필요.
      </div>
    </ReportPage>
  );
}
