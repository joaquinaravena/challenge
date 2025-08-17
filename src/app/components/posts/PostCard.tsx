"use client";

import { PostWithUser } from "@/types/posts";
import { formatDistanceToNow } from "date-fns";
import Image from "next/image";

interface PostCardProps {
  post: PostWithUser;
  onEdit?: (post: PostWithUser) => void;
  onDelete?: (postId: string) => void;
  isOwner?: boolean;
  className?: string;
}

export default function PostCard({
  post,
  onEdit,
  onDelete,
  isOwner = false,
  className = "",
}: PostCardProps) {
  const handleEdit = () => {
    if (onEdit) onEdit(post);
  };

  const handleDelete = () => {
    if (onDelete && confirm("Are you sure you want to delete this post?")) {
      onDelete(post.id);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return "Unknown time";
    }
  };

  const getUserDisplayName = () => {
    return post.user.full_name || post.user.email || "Unknown User";
  };

  const getUserAvatar = () => {
    return post.user.avatar_url || "/default-avatar.png";
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ${className}`}
    >
      {/* Post Header */}
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <Image
            src={getUserAvatar()}
            alt={getUserDisplayName()}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover bg-gray-200"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/default-avatar.png";
            }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {getUserDisplayName()}
            </p>
            <p className="text-xs text-gray-500">
              {formatDate(post.created_at)}
            </p>
          </div>
          {isOwner && (
            <div className="flex items-center space-x-2">
              <button
                onClick={handleEdit}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                title="Edit post"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                onClick={handleDelete}
                className="text-gray-400 hover:text-red-600 transition-colors p-1"
                title="Delete post"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Content */}
      <div className="px-6 py-4">
        <p className="text-gray-900 whitespace-pre-wrap break-words">
          {post.content}
        </p>
      </div>

      {/* Post Image */}
      {post.image_url && (
        <div className="px-6 pb-4">
          <Image
            src={post.image_url}
            alt="Post image"
            width={800}
            height={600}
            className="w-full h-auto rounded-lg object-cover max-h-96"
            loading="lazy"
          />
        </div>
      )}

      {/* Post Footer */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Posted {formatDate(post.created_at)}</span>
          {post.updated_at !== post.created_at && (
            <span className="text-xs">(edited)</span>
          )}
        </div>
      </div>
    </div>
  );
}
