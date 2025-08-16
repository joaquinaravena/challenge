import Login from "./components/Login";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Sterling Keep Challenge
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Sign in to get started or explore the posts
          </p>

          <div className="flex justify-center space-x-4">
            <Link
              href="/posts"
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              View Posts
            </Link>
          </div>
        </div>

        <Login />
      </div>
    </div>
  );
}
