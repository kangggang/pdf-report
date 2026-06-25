import ReportHeader from './components/ReportHeader';
import CoverPage from './components/CoverPage';
import ProjectOverviewPage from './components/ProjectOverviewPage';
import SiteBuildingStatusPage from './components/SiteBuildingStatusPage';
import LoadAnalysisSummaryPage from './components/LoadAnalysisSummaryPage';
import LoadAnalysisDetailPage from './components/LoadAnalysisDetailPage';
import EnvironmentPage from './components/EnvironmentPage';
import FacilityDesignPage from './components/FacilityDesignPage';
import PvPerformancePage1 from './components/PvPerformancePage1';
import PvPerformancePage2 from './components/PvPerformancePage2';
import LoadResponsePage from './components/LoadResponsePage';
import EssOperationPage from './components/EssOperationPage';
import EconomicAnalysisPage from './components/EconomicAnalysisPage';
import EconomicAnalysisPage2 from './components/EconomicAnalysisPage2';
import QuantitativeEffectPage from './components/QuantitativeEffectPage';
import SummaryPage from './components/SummaryPage';
import './App.css';

function App() {
  const handleReset = () => {
    window.location.reload();
  };

  return (
    <>
      <ReportHeader onReset={handleReset} />
      <div className="report-container">
        <CoverPage />
        <ProjectOverviewPage />
        <SiteBuildingStatusPage />
        <LoadAnalysisSummaryPage />
        <LoadAnalysisDetailPage />
        <EnvironmentPage />
        <FacilityDesignPage />
        <PvPerformancePage1 />
        <PvPerformancePage2 />
        <LoadResponsePage />
        <EssOperationPage />
        <EconomicAnalysisPage />
        <EconomicAnalysisPage2 />
        <QuantitativeEffectPage />
        <SummaryPage />
      </div>
    </>
  );
}

export default App;
