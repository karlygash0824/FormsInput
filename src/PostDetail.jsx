// import React from "react";
// import { useParams, Link } from "react-router-dom";

// export default function PostDetail() {
//   const { id } = useParams();
//   const posts = [
//     { id: 1, title: "Умра", description: "Умра рәсімі – тыныш әрі рухани сапар.", image: "/umra.jpg" },
//     { id: 2, title: "Қажылық", description: "Қажылық – әлем мұсылмандарының Меккеге жиналуы.", image: "/hajj.jpg" },
//     { id: 3, title: "Саяхат", description: "Саяхат – жаңа бағыттарға бару, рухани тәжірибе алу.", image: "/travel.jpg" },
//   ];

//   const post = posts.find((p) => p.id === parseInt(id));
//   if (!post) return <h2 className="text-center mt-10">Пост табылмады</h2>;

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-6">
//       <img src={post.image} alt={post.title} className="w-full rounded-xl mb-4" />
//       <h1 className="text-3xl font-bold mb-3">{post.title}</h1>
//       <p className="text-gray-700 text-lg">{post.description}</p>
//       <Link to="/" className="inline-block mt-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
//         ← Артқа қайту
//       </Link>
//     </div>
//   );
// }



import React from "react";
import { useParams, Link } from "react-router-dom";

export default function PostDetail() {
  const { id } = useParams();
  const posts = [
    { id: 1, title: "Умра", description: "Умра рәсімі – тыныш әрі рухани сапар.", image: "/umra.jpg" },
    { id: 2, title: "Қажылық", description: "Қажылық – әлем мұсылмандарының Меккеге жиналуы.", image: "/hajj.jpg" },
    { id: 3, title: "Саяхат", description: "Саяхат – жаңа бағыттарға бару, рухани тәжірибе алу.", image: "/travel.jpg" },
  ];

  const post = posts.find((p) => p.id === parseInt(id));
  if (!post) return <h2 className="text-center mt-10">Пост табылмады</h2>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <img src={post.image} alt={post.title} className="w-full rounded-xl mb-4" />
      <h1 className="text-3xl font-bold mb-3">{post.title}</h1>
      <p className="text-gray-700 text-lg">{post.description}</p>
      <Link to="/" className="inline-block mt-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
        ← Артқа қайту
      </Link>
    </div>
  );
}
