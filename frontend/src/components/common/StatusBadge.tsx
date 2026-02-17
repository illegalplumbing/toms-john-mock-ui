interface StatusBadgeProps {
  status: 'red' | 'green' | 'yellow' | 'blue';
  label: string;
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className={`status-badge ${status}`}>
      <span style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        backgroundColor: 'currentColor',
        display: 'inline-block',
      }} />
      {label}
    </span>
  );
}
