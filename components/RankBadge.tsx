interface RankBadgeProps {
  rank: string | number;
  color?: string;
}

export default function RankBadge({ rank, color = '#3b76ea' }: RankBadgeProps) {
  const rankNumber = Number(String(rank).replace(/^#/, ''));
  const topColors: Record<number, { background: string; shadow: string }> = {
    1: { background: '#FF4D4F', shadow: 'shadow-md shadow-red-500/30' },
    2: { background: '#FF7A45', shadow: 'shadow-sm shadow-orange-500/20' },
    3: { background: '#FFA940', shadow: 'shadow-sm shadow-yellow-500/20' },
  };
  const top = topColors[rankNumber];

  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-medium ${top ? `motion-safe:animate-pulse ${top.shadow}` : ''}`}
      style={{ backgroundColor: top?.background || `${color}15`, color: top ? 'white' : color }}
    >
      {rank}
    </span>
  );
}
