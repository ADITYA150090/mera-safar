interface DifficultyBadgeProps {
    level: "Easy" | "Moderate" | "Hard";
  }
  
  export default function DifficultyBadge({ level }: DifficultyBadgeProps) {
    const colors = {
      Easy: "bg-green-400",
      Moderate: "bg-yellow-400",
      Hard: "bg-red-500",
    };
    return (
      <span className={`px-3 py-1 rounded text-white font-semibold ${colors[level]}`}>
        {level}
      </span>
    );
  }
  