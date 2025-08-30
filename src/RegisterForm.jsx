import { useState } from "react";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateForm = () => {
    if (!/^[A-Za-zА-Яа-яЁёІіҢңҰұҚқӨөҮү]+$/.test(name)) {
      setError("Аты-жөн тек әріптерден тұруы керек!");
      return false;
    }
    if (!email.includes("@")) {
      setError("Email ішінде '@' белгісі болуы керек!");
      return false;
    }
    if (password.length < 8) {
      setError("Құпия сөз кемінде 8 таңбадан тұруы керек!");
      return false;
    }
    if (password !== confirmPassword) {
      setError("Құпия сөздер сәйкес емес!");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (validateForm()) {
      const user = { name, email, password };
      localStorage.setItem("user", JSON.stringify(user));
      setSuccess("✅ Тіркелу сәтті аяқталды!");

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Тіркелу</h2>

        <input
          type="text"
          placeholder="Аты-жөніңіз"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />

        <input
          type="password"
          placeholder="Құпия сөз"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />

        <input
          type="password"
          placeholder="Құпия сөзді қайталаңыз"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 mb-3 border rounded"
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-2">{success}</p>}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded disabled:bg-gray-400"
          disabled={!name || !email || !password || !confirmPassword}
        >
          Тіркелу
        </button>
      </form>
    </div>
  );
}

