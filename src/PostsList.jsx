// import React from "react";
// import { Link } from "react-router-dom";

// export default function PostsList() {
//   const posts = [
//     { id: 1, title: "Умра", description: "Умра рәсіміне тән тыныш көрініс.", image: "/umra.jpg" },
//     { id: 2, title: "Қажылық", description: "Қажылық кезіндегі ауқымды жиын көрінісі.", image: "/hajj.jpg" },
//     { id: 3, title: "Саяхат", description: "Ұшақ және жол жүру тақырыбына байланысты сурет.", image: "/travel.jpg" },
//   ];

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-6">
//       <h1 className="text-3xl font-bold text-center mb-6">Qamar Travel</h1>
//       <div className="grid md:grid-cols-3 gap-6">
//         {posts.map((post) => (
//           <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
//             <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
//             <div className="p-4">
//               <h2 className="text-xl font-semibold">{post.title}</h2>
//               <p className="text-gray-600">{post.description}</p>
//               <Link
//                 to={`/post/${post.id}`}
//                 className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//               >
//                 Толығырақ оқу →
//               </Link>
// <div className="text-center mt-6">
//   <Link
//     to="/contact"
//     className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
//   >
//     Бізбен байланыс
//   </Link>
// </div>


//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="text-center mt-6">
//         <Link
//           to="/form"
//           className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
//         >
//           Формаға өту
//         </Link>
//       </div>
//     </div>
//   );
// }



// import React from "react";
// import { Link } from "react-router-dom";

// export default function PostsList() {
//   const posts = [
//     { id: 1, title: "Умра", description: "Умра рәсіміне тән тыныш көрініс.", image: "/umra.jpg" },
//     { id: 2, title: "Қажылық", description: "Қажылық кезіндегі ауқымды жиын көрінісі.", image: "/hajj.jpg" },
//     { id: 3, title: "Саяхат", description: "Ұшақ және жол жүру тақырыбына байланысты сурет.", image: "/travel.jpg" },
//   ];

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-6">
//       <h1 className="text-3xl font-bold text-center mb-6">Qamar Travel</h1>
//       <div className="grid md:grid-cols-3 gap-6">
//         {posts.map((post) => (
//           <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
//             <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
//             <div className="p-4">
//               <h2 className="text-xl font-semibold">{post.title}</h2>
//               <p className="text-gray-600">{post.description}</p>
//               <Link
//                 to={`/post/${post.id}`}
//                 className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//               >
//                 Толығырақ оқу →
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="text-center mt-6 space-x-4">
//         <Link to="/form" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
//           Формаға өту
//         </Link>
//         <Link to="/contact" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
//           Бізбен байланыс
//         </Link>
//       </div>
//     </div>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";
import posts from "./posts.json"; // JSON файлдан импорттаймыз

export default function PostsList() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold text-center mb-6">Qamar Travel</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-600">{post.description}</p>
              <Link
                to={`/post/${post.id}`}
                className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Толығырақ оқу →
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-6 space-x-4">
        <Link to="/form" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
          Формаға өту
        </Link>
        <Link to="/contact" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
          Бізбен байланыс
        </Link>
      </div>
    </div>
  );
}
