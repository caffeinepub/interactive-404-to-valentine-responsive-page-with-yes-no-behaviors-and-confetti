interface EmojiBadgeProps {
  emoji: string;
}

export default function EmojiBadge({ emoji }: EmojiBadgeProps) {
  return (
    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full shadow-lg transition-all duration-500 ease-in-out transform hover:scale-110">
      <span className="text-5xl transition-all duration-500 ease-in-out">{emoji}</span>
    </div>
  );
}
