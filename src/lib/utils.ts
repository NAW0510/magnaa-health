export function getExpiryStatus(bestBeforeDate: string): {
  label: string
  color: string
  bgColor: string
  borderColor: string
  daysLeft: number
} {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const expiry = new Date(bestBeforeDate)
  expiry.setHours(0, 0, 0, 0)
  const daysLeft = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (daysLeft < 0) {
    return {
      label: 'Kedaluwarsa',
      color: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-300',
      daysLeft,
    }
  }
  if (daysLeft <= 30) {
    return {
      label: 'Segera Habis',
      color: 'text-amber-700',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-300',
      daysLeft,
    }
  }
  return {
    label: 'Masih Baik',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
    daysLeft,
  }
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
