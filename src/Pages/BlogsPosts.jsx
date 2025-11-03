import { useParams, Link } from "react-router-dom";
import { posts } from "../Data/posts";

export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post)
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Post Not Found</h1>
        <Link to="/" className="text-blue-600 hover:underline">
          ← Go back home
        </Link>
      </div>
    );

  return (
    <article className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img src={post.image} alt={post.title} className="w-full h-72 object-cover" />
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
        <p className="text-gray-500 mb-6">
          {post.date} · By {post.author}
        </p>
        <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
          {post.content}
        </div>
        <div className="mt-8">
          <Link to="/" className="text-blue-600 hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </article>
  );
}
