"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import api from "@/lib/api";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const submitTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  async function handleRegister(e?: React.MouseEvent | React.KeyboardEvent) {
    e?.preventDefault();

    // Debounce: 300ms içinde tekrar submit'i engelle
    if (submitTimeoutRef.current) return;

    if (!email?.trim() || !password?.trim() || !name?.trim()) {
      setError("Lütfen tüm alanları doldurun");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Email'i normalize et (trim + lowercase)
      const normalizedEmail = email.trim().toLowerCase();

      // Register
      await api.post("/api/auth/register", {
        name: name.trim(),
        email: normalizedEmail,
        password: password.trim(),
      });

      // Hemen login yap
      const signInResult = await signIn("credentials", {
        email: normalizedEmail,
        password: password.trim(),
        redirect: false,
      });

      if (signInResult?.error) {
        setError(signInResult.error);
        setIsLoading(false);
        return;
      }

      if (signInResult?.ok) {
        router.push("/boards");
        router.refresh();
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Kayıt başarısız. Email zaten kullanılıyor olabilir.",
      );
      setIsLoading(false);
    } finally {
      // Debounce timeout'u ayarla
      submitTimeoutRef.current = setTimeout(() => {
        submitTimeoutRef.current = null;
      }, 300);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !isLoading) handleRegister(e);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">Kayıt Ol</h1>

        {error && (
          <div className="p-3 bg-red-100 border border-red-300 rounded text-sm text-red-700">
            {error}
          </div>
        )}

        <input
          type="text"
          placeholder="Ad Soyad"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />

        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />

        <button
          onClick={handleRegister}
          disabled={isLoading || submitTimeoutRef.current !== null}
          className="w-full rounded bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:bg-gray-400 transition-colors"
        >
          {isLoading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
        </button>

        <p className="text-center text-sm text-gray-500">
          Zaten hesabın var mı?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Giriş yap
          </a>
        </p>
      </div>
    </main>
  );
}
