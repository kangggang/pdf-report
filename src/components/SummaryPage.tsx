import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import { keyMetrics } from '../data/reportData';

export default function SummaryPage() {
  return (
    <ReportPage pageNumber={15}>
      <h2 className="section-title">종합 요약</h2>

      <div className="alert alert-info mb-6">
        <p className="text-sm text-gray-700">
          본 시뮬레이션 결과, 1,200kW PV 설비와 2,000kWh ESS 연계 운영으로 <strong>45.1%의 RE100 달성</strong>, <strong>86.7%의 자가소비율</strong>을 통한 전력비 절감, 피크부하 절감, 온실가스 감축 등에서 유의미한 효과 기대.
        </p>
      </div>

      <h3 className="subsection-title">핵심 지표 요약</h3>

      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-600 mb-2">에너지</p>
        <div className="metric-grid">
          <MetricCard label="연간 전력사용" value={(keyMetrics.energyConsumption / 1000000).toFixed(1)} unit="M kWh" />
          <MetricCard label="재생에너지발전" value={(keyMetrics.pvGeneration / 1000000).toFixed(2)} unit="M kWh" />
          <MetricCard label="에너지자립률" value={keyMetrics.energyIndependence} unit="%" highlight />
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-600 mb-2">성능</p>
        <div className="metric-grid">
          <MetricCard label="RE100달성률" value={keyMetrics.re100Achievement} unit="%" />
          <MetricCard label="자가소비율" value={keyMetrics.selfConsumptionRate} unit="%" />
          <MetricCard label="피크절감률" value={keyMetrics.peakReductionRate} unit="%" highlight />
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-600 mb-2">경제성</p>
        <div className="metric-grid">
          <MetricCard label="전기료절감액" value="280" unit="M원" />
          <MetricCard label="NPV" value="430" unit="M원" highlight />
          <MetricCard label="IRR" value="8.2" unit="%" />
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-600 mb-2">환경</p>
        <div className="metric-grid">
          <MetricCard label="연간CO₂감축" value={keyMetrics.co2AnnualReduction} unit="tCO₂eq" />
          <MetricCard label="누적감축량" value={(keyMetrics.co2CumulativeReduction / 1000).toFixed(1)} unit="k tCO₂eq" highlight />
          <MetricCard label="회수기간" value="7.8" unit="년" />
        </div>
      </div>

      <h3 className="subsection-title">추진 방향</h3>
      <div className="space-y-2 text-sm">
        <div className="flex gap-3">
          <span className="font-bold text-primary shrink-0">①</span>
          <div><strong>단계별 설비 확대</strong> - PV 우선 도입 후 PVT, ST 추가 검토</div>
        </div>
        <div className="flex gap-3">
          <span className="font-bold text-primary shrink-0">②</span>
          <div><strong>피크저감 최적화</strong> - ESS 운영 고도화로 기본요금 절감</div>
        </div>
        <div className="flex gap-3">
          <span className="font-bold text-primary shrink-0">③</span>
          <div><strong>정부지원 활용</strong> - RE100, REC, 보조금 등 활용</div>
        </div>
        <div className="flex gap-3">
          <span className="font-bold text-primary shrink-0">④</span>
          <div><strong>모니터링 체계</strong> - 실시간 성능 모니터링</div>
        </div>
      </div>

      <div className="alert alert-success mt-6">
        <p className="alert-title">결론</p>
        <p className="alert-description">
          본 사업은 기술적 타당성, 경제적 수익성, 환경적 효과 모두에서 실행 가능성이 높음. 조기 추진으로 에너지 비용 절감과 탄소중립 목표 달성에 선제적 대응 가능.
        </p>
      </div>
    </ReportPage>
  );
}
