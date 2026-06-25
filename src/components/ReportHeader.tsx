interface ReportHeaderProps {
  onReset: () => void;
}

export default function ReportHeader({ onReset }: ReportHeaderProps) {
  return (
    <div className="report-header no-print">
      <div className="report-header-content">
        <h2 className="report-header-title">Simulation Report Preview</h2>
        <div className="report-header-buttons">
          <button
            onClick={() => window.print()}
            className="btn btn-primary btn-md"
          >
            PDF 다운로드
          </button>
          <button
            onClick={onReset}
            className="btn btn-secondary btn-md"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
