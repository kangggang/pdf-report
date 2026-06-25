import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar, Line } from 'recharts';
import { keyMetrics, weatherHourlyData } from '../data/reportData';

export default function EnvironmentPage() {
  const monthlyWeatherData = [
    { month: '1월', temp: 2, humidity: 55, irradiance: 200 },
    { month: '2월', temp: 4, humidity: 52, irradiance: 240 },
    { month: '3월', temp: 10, humidity: 48, irradiance: 350 },
    { month: '4월', temp: 18, humidity: 50, irradiance: 420 },
    { month: '5월', temp: 24, humidity: 55, irradiance: 480 },
    { month: '6월', temp: 27, humidity: 60, irradiance: 500 },
    { month: '7월', temp: 29, humidity: 65, irradiance: 520 },
    { month: '8월', temp: 28, humidity: 63, irradiance: 510 },
    { month: '9월', temp: 22, humidity: 58, irradiance: 440 },
    { month: '10월', temp: 15, humidity: 52, irradiance: 350 },
    { month: '11월', temp: 8, humidity: 50, irradiance: 260 },
    { month: '12월', temp: 3, humidity: 54, irradiance: 200 },
  ];

  return (
    <ReportPage
      pageNumber={6}
      sidebarTitle="환경 데이터"
      sidebarContent="산업단지의 기후 조건, 기온, 습도, 일사량 등 시계열 분석을 통한 PV 성능 예측 기초자료"
    >
      <h2 className="section-title">환경 데이터 분석</h2>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        주요 환경 지표
      </h3>
      <div className="metric-grid">
        <MetricCard label="평균기온" value={keyMetrics.avgAmbientTemp} unit="℃" />
        <MetricCard label="평균습도" value={keyMetrics.avgHumidity} unit="%" />
        <MetricCard label="연간 GHI" value={(keyMetrics.annualGHI / 1000).toFixed(1)} unit="M Wh/㎡" highlight />
        <MetricCard label="평균 풍속" value={keyMetrics.avgWindSpeed} unit="m/s" />
        <MetricCard label="대기압" value={keyMetrics.atmosphericPressure} unit="hPa" />
        <MetricCard label="연간 POA" value="1,200" unit="Wh/㎡" />
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">2</span>
        시간별 기온 및 습도 패턴
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={weatherHourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hour" fontSize={11} />
            <YAxis yAxisId="left" fontSize={11} />
            <YAxis yAxisId="right" orientation="right" fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#313DB8" strokeWidth={2} dot={false} name="기온" />
            <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="#7dd3fc" strokeWidth={2} dot={false} name="습도" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">3</span>
        시간별 일사량 (GHI) 프로파일
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={weatherHourlyData}>
            <defs>
              <linearGradient id="colorGHI" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#313DB8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#313DB8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hour" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Area type="monotone" dataKey="ghi" stroke="#313DB8" fill="url(#colorGHI)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">4</span>
        월별 환경 조건
      </h3>
      <div className="chart-card avoid-break">
        <ResponsiveContainer width="100%" height={220}>
          <ComposedChart data={monthlyWeatherData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" fontSize={11} />
            <YAxis yAxisId="left" fontSize={11} />
            <YAxis yAxisId="right" orientation="right" fontSize={11} />
            <Tooltip contentStyle={{ fontSize: '12px' }} />
            <Bar yAxisId="left" dataKey="irradiance" fill="#dbeafe" name="일사량" />
            <Line yAxisId="right" type="monotone" dataKey="temp" stroke="#313DB8" strokeWidth={2} dot={false} name="기온" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-comment">
        연간 GHI {(keyMetrics.annualGHI / 1000).toFixed(0)}M Wh/㎡, 평균기온 {keyMetrics.avgAmbientTemp}℃로 태양광 설비 설치에 적합한 입지. 하계 일사량 최고, 동계 최저.
      </div>
    </ReportPage>
  );
}
