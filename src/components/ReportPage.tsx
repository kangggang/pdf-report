interface ReportPageProps {
  pageNumber: number;
  sidebarTitle?: string;
  sidebarContent?: string;
  children: React.ReactNode;
}

export default function ReportPage({ pageNumber, sidebarTitle, sidebarContent, children }: ReportPageProps) {
  return (
    <div className="report-page">
      {sidebarTitle && (
        <div className="page-sidebar">
          <div className="sidebar-section">
            <h2 className="sidebar-title">{sidebarTitle}</h2>
            {sidebarContent && <div className="sidebar-info">{sidebarContent}</div>}
          </div>
        </div>
      )}
      <div className={sidebarTitle ? 'page-main' : 'page-main' + ' ' + 'w-full'}>
        {children}
      </div>
      <div className="page-info">산업단지 재생에너지 설계 시뮬레이션</div>
      <div className="page-number">{pageNumber}</div>
    </div>
  );
}
