interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "positive" | "neutral" | "negative";
  inverted?: boolean;
  icon?: string;
}

export default function StatCard({
  label,
  value,
  change,
  changeType = "positive",
  inverted = false,
  icon,
}: StatCardProps) {
  const changeColor =
    changeType === "positive"
      ? "text-emerald-600"
      : changeType === "negative"
      ? "text-red-600"
      : "text-stone-400";

  return (
    <div
      className={`p-8 flex flex-col justify-between h-48 border border-transparent hover:border-outline-variant transition-colors group relative overflow-hidden ${
        inverted
          ? "bg-primary text-on-primary"
          : "bg-surface-container-low"
      }`}
    >
      <p
        className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
          inverted ? "text-stone-400" : "text-stone-500"
        } relative z-10`}
      >
        {label}
      </p>
      <div className="flex items-baseline gap-2 relative z-10">
        <span
          className={`text-5xl font-black tracking-tighter ${
            inverted ? "text-white" : ""
          }`}
        >
          {value}
        </span>
        {change && (
          <span
            className={`text-xs font-bold ${
              inverted ? "text-stone-400" : changeColor
            }`}
          >
            {change}
          </span>
        )}
      </div>
      {icon && (
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <span
            className={`material-symbols-outlined text-[120px] ${
              inverted ? "text-white" : "text-black"
            }`}
          >
            {icon}
          </span>
        </div>
      )}
    </div>
  );
}
