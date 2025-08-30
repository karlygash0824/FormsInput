// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// export default function MyForm() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Name: ${name}, Email: ${email}`);
//   };

//   return (
//     <div className="max-w-md mx-auto p-4">
//       <form onSubmit={handleSubmit} className="p-4 border rounded">
//         <label className="block mb-2">
//           Name:
//           <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded w-full mt-1" />
//         </label>
//         <label className="block mb-2">
//           Email:
//           <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 rounded w-full mt-1" />
//         </label>
//         <button type="submit" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
//           Submit
//         </button>
//       </form>
//       <div className="mt-4 text-center">
//         <Link to="/" className="text-blue-600 hover:underline">← Артқа қайту</Link>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function MyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name}, Email: ${email}`);
    setName("");
    setEmail("");
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded shadow-md mt-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          Name:
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded w-full mt-1" required />
        </label>
        <label className="block">
          Email:
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 rounded w-full mt-1" required />
        </label>
        <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Submit
        </button>
      </form>
      <div className="mt-4 text-center">
        <Link to="/" className="text-blue-600 hover:underline">← Артқа қайту</Link>
      </div>
    </div>
  );
}
