interface MetricCardProps {
  label: string;
  value: number | string;
  unit?: string;
  highlight?: boolean;
}

export default function MetricCard({ label, value, unit, highlight = false }: MetricCardProps) {
  const formattedValue = typeof value === 'number'
    ? value.toLocaleString('ko-KR', { maximumFractionDigits: 1 })
    : value;

  return (
    <div className={`metric-card ${highlight ? 'highlight' : ''}`}>
      <div className="metric-label">{label}</div>
      <div className="flex items-baseline gap-1">
        <div className="metric-value">{formattedValue}</div>
        {unit && <div className="metric-unit">{unit}</div>}
      </div>
    </div>
  );
}
