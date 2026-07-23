"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    if (isRegistering) {
      // Registro de nueva cuenta
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        alert("¡Cuenta creada exitosamente! Ya puedes iniciar sesión.");
        setIsRegistering(false);
      }
    } else {
      // Inicio de sesión
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMsg("Credenciales inválidas. Revisa tu correo y contraseña.");
      } else {
        router.push("/");
      }
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-6">
        <div className="text-center">
          <span className="text-4xl">🚐</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">
            Control de Tickets
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {isRegistering
              ? "Crea una cuenta para tu operador"
              : "Ingresa tus credenciales para acceder"}
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Correo Electrónico
            </label>
            <input
              type="email"
              required
              placeholder="operador@transporte.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-sm transition shadow-sm disabled:opacity-50"
          >
            {loading
              ? "Cargando..."
              : isRegistering
              ? "Crear Cuenta"
              : "Iniciar Sesión"}
          </button>
        </form>

        <div className="text-center border-t pt-4">
          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setErrorMsg("");
            }}
            className="text-xs text-blue-600 hover:underline font-semibold"
          >
            {isRegistering
              ? "¿Ya tienes cuenta? Inicia Sesión"
              : "¿Necesitas registrar un nuevo operador? Crear cuenta"}
          </button>
        </div>
      </div>
    </main>
  );
}