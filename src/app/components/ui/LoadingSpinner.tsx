interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  centered?: boolean // New prop
}

export default function LoadingSpinner({ size = 'md', className = '', centered = false }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  const spinner = (
    <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 ${sizeClasses[size]} ${className}`} />
  )

  if (centered) {
    return (
      <div className="flex justify-center items-center py-12">
        {spinner}
      </div>
    )
  }

  return spinner
}

