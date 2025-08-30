// import { useState } from "react";
// import axios from "axios";

// export default function UserForm() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [response, setResponse] = useState(null);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResponse(null);

//     try {
//       const res = await axios.post("https://jsonplaceholder.typicode.com/users", {
//         name,
//         email,
//       });
//       setResponse(res.data); // Серверден келген жауапты сақтау
//     } catch (err) {
//       setError("Қате орын алды, қайта байқап көріңіз!");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-4 text-center">Пайдаланушы формасы</h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Атыңыз"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border p-2 rounded"
//             required
//           />

//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full border p-2 rounded"
//             required
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
//           >
//             Жіберу
//           </button>
//         </form>

//         {response && (
//           <div className="mt-4 p-3 bg-green-100 text-green-800 rounded">
//             ✅ Жауап алынды: <br />
//             <strong>Аты:</strong> {response.name} <br />
//             <strong>Email:</strong> {response.email}
//           </div>
//         )}

//         {error && (
//           <div className="mt-4 p-3 bg-red-100 text-red-800 rounded">{error}</div>
//         )}
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import axios from "axios";

export default function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await axios.post("https://jsonplaceholder.typicode.com/users", {
        name,
        email,
      });
      setResponse(res.data);
    } catch (err) {
      setError("Қате шықты! Кейінірек қайталап көріңіз.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded-xl mt-10">
      <h2 className="text-xl font-bold mb-4">Пайдаланушы деректерін жіберу</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Атыңыз"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Жіберу
        </button>
      </form>

      {/* Жауап шығару */}
      {response && (
        <div className="mt-4 p-3 border rounded bg-green-50">
          <h3 className="font-semibold">API жауабы:</h3>
          <pre className="text-sm">{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}

      {/* Қате шықса */}
      {error && <p className="text-red-500 mt-3">{error}</p>}
    </div>
  );
}


