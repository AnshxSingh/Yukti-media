const figures = [
  ['1M+', 'Total views'],
  ['300+', 'Reels edited'],
  ['10+', 'Websites built'],
  ['100%', 'Client satisfaction'],
];

export default function DashboardMetrics() {
  return (
    <dl className="metrics">
      {figures.map(([number, label]) => (
        <div key={label}><dt>{label}</dt><dd>{number}</dd></div>
      ))}
    </dl>
  );
}
