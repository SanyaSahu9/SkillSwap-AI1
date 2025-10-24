import { Star } from "lucide-react"

interface RatingDisplayProps {
  rating: number
  jobsDone: number
  className?: string
}

export function RatingDisplay({ rating, jobsDone, className = "" }: RatingDisplayProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.round(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">{rating.toFixed(1)}</p>
        <p className="text-xs text-muted-foreground">{jobsDone} jobs completed</p>
      </div>
    </div>
  )
}
