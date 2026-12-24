import ReviewsCard from '../components/notifications/ReviewsCard'

// Visit ratings for staff whose role opens "reports" (W62); the owner also sees them under notifications.
export default function Reviews() {
  return (
    <div className="max-w-3xl">
      <ReviewsCard page />
    </div>
  )
}
