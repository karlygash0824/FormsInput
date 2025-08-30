// // src/ContactForm.jsx
// import React, { useState } from "react";

// export default function ContactForm() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Хабарлама жіберілді!\n\nАты: ${name}\nEmail: ${email}\nХабарлама: ${message}`);
//     setName("");
//     setEmail("");
//     setMessage("");
//   };

//   return (
//     <div className="max-w-md mx-auto p-4 border rounded shadow-md mt-6">
//       <h2 className="text-2xl font-bold mb-4 text-center">Бізбен байланыс</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <label className="block">
//           Аты:
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border p-2 rounded w-full mt-1"
//             required
//           />
//         </label>

//         <label className="block">
//           Email:
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border p-2 rounded w-full mt-1"
//             required
//           />
//         </label>

//         <label className="block">
//           Хабарлама:
//           <textarea
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             className="border p-2 rounded w-full mt-1"
//             rows="4"
//             required
//           />
//         </label>

//         <button
//           type="submit"
//           className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           Жіберу
//         </button>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import { sendTelegramMessage } from "./sendMessage";
import { Link } from "react-router-dom";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendTelegramMessage(name, email, message);
      alert("Хабарлама жіберілді!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      alert("Хабарлама жіберілмеді. Қайта көріңіз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Бізбен байланыс</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          Аты:
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded w-full mt-1" required />
        </label>
        <label className="block">
          Email:
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 rounded w-full mt-1" required />
        </label>
        <label className="block">
          Хабарлама:
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="border p-2 rounded w-full mt-1" rows="4" required />
        </label>
        <button type="submit" disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          {loading ? "Жіберілуде..." : "Жіберу"}
        </button>
      </form>
      <div className="mt-4 text-center">
        <Link to="/" className="text-blue-600 hover:underline">← Артқа қайту</Link>
      </div>
    </div>
  );
}
