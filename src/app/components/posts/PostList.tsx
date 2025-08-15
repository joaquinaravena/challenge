'use client'

import { PostWithUser } from '@/types/posts'
import PostCard from './PostCard'
import LoadingSpinner from '../ui/LoadingSpinner'

interface PostListProps {
  posts: PostWithUser[]
  isLoading?: boolean
  hasMore?: boolean        // New prop
  onLoadMore?: () => void  // New prop
  onEdit?: (post: PostWithUser) => void
  onDelete?: (postId: string) => void
  currentUserId?: string
  className?: string
}

export default function PostList({ 
  posts, 
  isLoading = false, 
  onEdit, 
  onDelete, 
  currentUserId,
  className = '',
  hasMore,
  onLoadMore
}: PostListProps) {
  if (isLoading) {
    return <LoadingSpinner size="lg" centered />
  }

  if (posts.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="text-gray-500">
          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
          <p className="text-gray-500 mb-4">Be the first to share something!</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Create First Post
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onEdit={onEdit}
          onDelete={onDelete}
          isOwner={currentUserId === post.user_id}
        />
      ))}
      {hasMore && (
        <div className="text-center py-6">
          <button
            onClick={onLoadMore}
            disabled={isLoading}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 disabled:opacity-50"
          >
            {isLoading ? 'Loading...' : 'Load More Posts'}
          </button>
        </div>
      )}
    </div>
  )
}
