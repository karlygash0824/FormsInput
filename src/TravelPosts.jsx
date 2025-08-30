import React from "react";

const posts = [
  {
    id: 1,
    title: "Umra",
    description: "Умра рәсіміне тән тыныш көрініс.",
    image: "/umra.jpg",
  },
  {
    id: 2,
    title: "Hajj",
    description: "Қажылық кезіндегі ауқымды жиын көрінісі.",
    image: "/hajj.jpg",
  },
  {
    id: 3,
    title: "Travel",
    description: "Ұшақ/жол жүру тақырыбына байланысты сурет.",
    image: "/travel.jpg",
  },
];

export default function TravelPosts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {posts.map((post) => (
        <div key={post.id} className="border rounded shadow p-2">
          <img src={post.image} alt={post.title} className="w-full h-48 object-cover rounded" />
          <h2 className="text-xl font-bold mt-2">{post.title}</h2>
          <p className="text-gray-700">{post.description}</p>
        </div>
      ))}
    </div>
  );
}
