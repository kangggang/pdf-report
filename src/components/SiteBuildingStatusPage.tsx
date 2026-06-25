import ReportPage from './ReportPage';
import DataTable from './DataTable';
import { projectInfo, buildingListData } from '../data/reportData';

export default function SiteBuildingStatusPage() {
  const columns = [
    { key: 'company', label: '기업명' },
    { key: 'address', label: '주소' },
    { key: 'industrial', label: '업종' },
    { key: 'area', label: '면적(㎡)', render: (v: number) => v.toLocaleString() },
  ];

  return (
    <ReportPage pageNumber={3}>
      <h2 className="section-title">대상지 및 선택 건물 현황</h2>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">선택사업장</p>
          <p className="font-bold text-primary text-2xl mt-1">{projectInfo.selectedBuildings}</p>
        </div>
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">분석가능</p>
          <p className="font-bold text-primary text-2xl mt-1">{projectInfo.selectedBuildings}</p>
        </div>
        <div className="alert alert-default">
          <p className="text-xs text-gray-500">데이터완보율</p>
          <p className="font-bold text-primary text-2xl mt-1">100%</p>
        </div>
      </div>

      <div className="minimap-placeholder">
        🗺️ 대상지 위치도
      </div>

      <h3 className="subsection-title mt-6">선택 사업장 목록 (상위 5개)</h3>
      <div className="card">
        <DataTable columns={columns} data={buildingListData.slice(0, 5)} />
      </div>

      <div className="alert alert-success mt-6">
        <p className="alert-description">
          대상 산업단지의 {projectInfo.selectedBuildings}개 사업장 모두 필수 데이터 완전 확보. 100% 정밀한 시뮬레이션 가능.
        </p>
      </div>
    </ReportPage>
  );
}
