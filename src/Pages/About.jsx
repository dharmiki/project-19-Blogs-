export default function About() {
  return (
    <div className="max-w-3xl mx-auto text-center bg-white p-8 rounded-2xl shadow-md">
      <h1 className="text-4xl font-bold mb-4">About This Blog</h1>
      <p className="text-gray-700 leading-relaxed text-lg">
        This blog was created using <strong>React.js</strong> and styled with the
        <strong> Tailwind CSS CDN</strong>.  
        It’s a simple, modern layout showcasing how easily you can build
        beautiful front-end projects with minimal setup.
      </p>
      <p className="mt-6 text-gray-600">
        Built by <span className="font-semibold text-blue-600">You</span> 💙
      </p>
    </div>
  );
}
