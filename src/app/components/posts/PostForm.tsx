'use client'

import { useState } from 'react'
import { PostFormData } from '@/types/posts'
import { createPost } from '@/app/actions/posts'
import ImageUpload from './ImageUpload'
import LoadingSpinner from '../ui/LoadingSpinner'

interface PostFormProps {
  onCancel?: () => void
  initialData?: Partial<PostFormData>
  className?: string
}

export default function PostForm({ onCancel, initialData, className = '' }: PostFormProps) {
  const [formData, setFormData] = useState<PostFormData>({
    content: initialData?.content || '',
    image: initialData?.image || null
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.content.trim()) {
      setError('Please enter some content for your post')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      const result = await createPost(formData)
      
      if (result.success) {
        // Reset form on success
        setFormData({ content: '', image: null })
        // You can add a success message or redirect here
      } else {
        setError(result.error || 'Failed to create post')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, content: e.target.value }))
    if (error) setError(null)
  }

  const handleImageChange = (file: File | null) => {
    setFormData(prev => ({ ...prev, image: file }))
  }

  const characterCount = formData.content.length
  const maxCharacters = 1000
  const isOverLimit = characterCount > maxCharacters

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            What&apos;s on your mind?
          </label>
          <textarea
            id="content"
            name="content"
            rows={4}
            value={formData.content}
            onChange={handleContentChange}
            placeholder="Share your thoughts..."
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none ${
              isOverLimit ? 'border-red-300' : 'border-gray-300'
            }`}
            maxLength={maxCharacters}
          />
          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs ${isOverLimit ? 'text-red-600' : 'text-gray-500'}`}>
              {characterCount}/{maxCharacters} characters
            </span>
            {isOverLimit && (
              <span className="text-xs text-red-600">
                Character limit exceeded
              </span>
            )}
          </div>
        </div>

        <ImageUpload
          onImageChange={handleImageChange}
        />

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="flex justify-end space-x-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting || !formData.content.trim() || isOverLimit}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Creating...</span>
              </>
            ) : (
              <span>Create Post</span>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
