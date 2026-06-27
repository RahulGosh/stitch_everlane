export default function ReviewCard({ review }) {
  return (
    <div className="border border-primary-fixed p-6">
      <div className="flex gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className="material-symbols-outlined text-[14px] text-primary"
            style={{ fontVariationSettings: `'FILL' ${star <= review.rating ? 1 : 0}` }}
          >
            star
          </span>
        ))}
      </div>
      <p className="font-display-xl text-[28px] italic mb-6 leading-tight">"{review.quote}"</p>
      <p className="font-label-caps text-label-caps uppercase text-secondary">
        — {review.author}
      </p>
    </div>
  )
}
