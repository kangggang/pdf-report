import ReportPage from './ReportPage';
import { projectInfo } from '../data/reportData';

export default function CoverPage() {
  return (
    <ReportPage pageNumber={1}>
      <div className="cover-page-content">
        {/* Symbolic Graphic */}
        <svg viewBox="0 0 200 120" width="200" height="120" style={{ margin: '0 auto 60px' }}>
          {/* Energy network pattern */}
          <circle cx="50" cy="60" r="3" fill="#313DB8" />
          <circle cx="100" cy="60" r="3" fill="#313DB8" />
          <circle cx="150" cy="60" r="3" fill="#313DB8" />
          <circle cx="75" cy="30" r="3" fill="#7dd3fc" />
          <circle cx="125" cy="30" r="3" fill="#7dd3fc" />
          <circle cx="75" cy="90" r="3" fill="#7dd3fc" />
          <circle cx="125" cy="90" r="3" fill="#7dd3fc" />

          {/* Connection lines */}
          <line x1="50" y1="60" x2="75" y2="30" stroke="#313DB8" strokeWidth="1.5" opacity="0.6" />
          <line x1="50" y1="60" x2="75" y2="90" stroke="#313DB8" strokeWidth="1.5" opacity="0.6" />
          <line x1="100" y1="60" x2="75" y2="30" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.6" />
          <line x1="100" y1="60" x2="125" y2="30" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.6" />
          <line x1="100" y1="60" x2="75" y2="90" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.6" />
          <line x1="100" y1="60" x2="125" y2="90" stroke="#7dd3fc" strokeWidth="1.5" opacity="0.6" />
          <line x1="150" y1="60" x2="125" y2="30" stroke="#313DB8" strokeWidth="1.5" opacity="0.6" />
          <line x1="150" y1="60" x2="125" y2="90" stroke="#313DB8" strokeWidth="1.5" opacity="0.6" />
        </svg>

        {/* Title */}
        <h1 className="cover-title">
          산업단지 재생에너지 설계<br />시뮬레이션 보고서
        </h1>

        {/* Project Info */}
        <div className="cover-info" style={{ marginTop: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '12px', color: '#a0aac0', marginBottom: '4px' }}>PROJECT</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#1a202c' }}>{projectInfo.projectName}</div>
          </div>
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '12px', color: '#a0aac0', marginBottom: '4px' }}>SITE</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#1a202c' }}>{projectInfo.siteName}</div>
          </div>
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '12px', color: '#a0aac0', marginBottom: '4px' }}>LOCATION</div>
            <div style={{ fontSize: '14px', color: '#4a5568' }}>{projectInfo.address}</div>
          </div>
          <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #e8ecf3' }}>
            <div style={{ fontSize: '11px', color: '#707890', marginBottom: '2px' }}>Analysis Period</div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#313DB8' }}>
              {projectInfo.analysisStartDate} ~ {projectInfo.analysisEndDate}
            </div>
            <div style={{ fontSize: '11px', color: '#707890', marginTop: '8px' }}>Report Date: {projectInfo.reportDate}</div>
          </div>
        </div>
      </div>
    </ReportPage>
  );
}
