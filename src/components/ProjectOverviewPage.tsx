import ReportPage from './ReportPage';
import MetricCard from './MetricCard';
import DataTable from './DataTable';
import { projectInfo, keyMetrics, buildingListData } from '../data/reportData';

export default function ProjectOverviewPage() {
  const overviewColumns = [
    { key: 'company', label: '기업명' },
    { key: 'address', label: '주소' },
    { key: 'industrial', label: '업종' },
    { key: 'area', label: '면적(㎡)', render: (v: number) => v.toLocaleString() },
  ];

  return (
    <ReportPage
      pageNumber={2}
      sidebarTitle="프로젝트 개요"
      sidebarContent="산업단지의 재생에너지 설비 도입을 통한 에너지 절감 및 탄소중립 목표 달성을 위한 종합 분석"
    >
      <h2 className="section-title">프로젝트 개요</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
        <div className="alert alert-default">
          <div className="text-xs text-muted mb-2">프로젝트명</div>
          <div className="font-bold" style={{ fontSize: '13px' }}>{projectInfo.projectName}</div>
        </div>
        <div className="alert alert-default">
          <div className="text-xs text-muted mb-2">대상지명</div>
          <div className="font-bold" style={{ fontSize: '13px' }}>{projectInfo.siteName}</div>
        </div>
        <div className="alert alert-default" style={{ gridColumn: '1 / -1' }}>
          <div className="text-xs text-muted mb-2">위치</div>
          <div className="font-bold" style={{ fontSize: '13px' }}>{projectInfo.address}</div>
        </div>
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">1</span>
        주요 지표
      </h3>
      <div className="metric-grid">
        <MetricCard label="선택 사업장" value={projectInfo.selectedBuildings} unit="개" />
        <MetricCard label="전체 사업장" value={projectInfo.totalBuildings} unit="개" />
        <MetricCard label="총 면적" value={projectInfo.totalArea} unit="㎡" />
        <MetricCard label="계약전력" value={projectInfo.contractPower} unit="kW" />
        <MetricCard label="연간 전력" value={(keyMetrics.energyConsumption / 1000000).toFixed(1)} unit="M kWh" highlight />
        <MetricCard label="최대수요" value={projectInfo.peakDemandPower} unit="kW" />
      </div>

      <h3 className="subsection-title">
        <span className="subsection-badge">2</span>
        선택 사업장 현황
      </h3>
      <div className="card">
        <DataTable columns={overviewColumns} data={buildingListData.slice(0, 5)} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '24px' }}>
        <div className="alert alert-default">
          <div className="text-xs text-muted mb-2">분석 기간</div>
          <div className="font-semibold" style={{ fontSize: '13px' }}>
            {projectInfo.analysisStartDate} ~ {projectInfo.analysisEndDate}
          </div>
        </div>
        <div className="alert alert-default">
          <div className="text-xs text-muted mb-2">분석 목적</div>
          <div style={{ fontSize: '12px' }}>
            {projectInfo.analysisObjective.map(obj => (
              <span key={obj} className="badge badge-primary" style={{ marginRight: '4px' }}>
                {obj}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ReportPage>
  );
}
