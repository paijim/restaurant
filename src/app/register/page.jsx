'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const router = useRouter();


  useEffect(() => {
    // Attendre que jQuery et validate soient disponibles
    if (window.$ && $.fn && $.fn.validate) {
      $("form").validate({
        rules: {
          username: "required",
          email: {
            required: true,
            email: true
          },
          password: "required"
        },
        messages: {
          username: "Veuillez entrer un nom d’utilisateur",
          email: "Veuillez entrer un email valide",
          password: "Veuillez entrer un mot de passe"
        }
      });
    }
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    if (res.ok) {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (!result.error) {
        router.push("/home");
      } else {
        setError("Erreur lors de la connexion");
      }
    } else {
      const data = await res.json();
      setError(data.error || "Erreur inconnue");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          <div className="mt-12 flex flex-col items-center">
            <h1 className="flex-1 overflow-hidden rounded-[100%] shadow-lg">
                <Image
                    src="/img/thaliako.jpg" // <-- mets le chemin de ton image ici
                    alt="Thaliako"
                    width={100}            // <-- largeur souhaitée
                    height={40}            // <-- hauteur souhaitée
                    className="w-full h-auto object-cover transform transition-transform duration-500 hover:scale-105"
                />
            </h1>
            {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

            <div className="w-full flex-1 mt-8">
              <div className="mx-auto max-w-xs">
                <form onSubmit={handleRegister}>
                  <input
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
                    type="text"
                    placeholder="Nom d’utilisateur"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                  <input
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <input
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    className="mt-5 tracking-wide font-semibold bg-green-500 text-gray-100 w-full py-4 rounded-lg hover:bg-green-700 transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none"
                  >
                    <span className="ml-3">S’inscrire</span>
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-700">
                  Déjà un compte ?{" "}
                  <a
                    href="/login"
                    className="text-green-600 font-semibold hover:underline"
                  >
                    Se connecter
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
