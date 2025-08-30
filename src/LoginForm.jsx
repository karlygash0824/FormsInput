import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // localStorage-тен қолданушыны алу
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setError("Ешқандай тіркелген қолданушы табылмады!");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      setSuccess("Жүйеге сәтті кірдіңіз!");
      setError("");
    } else {
      setError("Email немесе құпия сөз қате!");
      setSuccess("");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <h2 className="text-2xl font-bold text-center">Кіру</h2>

      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 border rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Құпия сөз"
        className="w-full p-2 border rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">{success}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        Кіру
      </button>
    </form>
  );
}
