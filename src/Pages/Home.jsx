import { Link } from "react-router-dom";
import { posts } from "../Data/posts";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-10">Welcome to My Blog</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2 text-gray-900 hover:text-blue-600 transition">
                <Link to={`/post/${post.id}`}>{post.title}</Link>
              </h2>
              <p className="text-gray-500 text-sm mb-4">
                {post.date} · By {post.author}
              </p>
              <p className="text-gray-700 mb-4">
                {post.content.slice(0, 100)}...
              </p>
              <Link
                to={`/post/${post.id}`}
                className="text-blue-600 font-medium hover:underline"
              >
                Read more →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
