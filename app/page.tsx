"use client";

import { supabase } from "@/Backend/lib/supabase";
import { useState } from "react";
import ConnexionInput from "@/components/RegisterComponents/Connexion/ConnexionInput";
import HeaderComponents from "@/components/RegisterComponents/HeaderComponent";
import LinkConnexion from "@/components/RegisterComponents/LinkConnexion";
import BreakLine from "@/components/RegisterComponents/BreakLine";
import ButtonLine from "@/components/RegisterComponents/OtherConnexionButton.tsx/ButtonLine";
import Sign from "@/components/RegisterComponents/Sign";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignIn = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        if (!email || !password) {
            setMessage("Veuillez remplir tous les champs.");
            return;
        }

        setLoading(true);
        setMessage("");

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            const errorMsg =
                error.message === "Invalid login credentials"
                    ? "E-mail ou mot de passe incorrect."
                    : error.message;
            setMessage(errorMsg);
            setLoading(false);
        } else {
            setMessage("Connexion réussie. Redirection...");
            setTimeout(() => {
                window.location.href = "/dashboard";
            }, 500);
        }
    };

    return (
        <main className="min-h-dvh w-full bg-neutral-50 text-neutral-900 select-none antialiased flex flex-col justify-center items-center px-4 py-8">
            <div className="w-full max-w-md bg-white rounded-2xl border border-neutral-200/80 shadow-xs p-6 sm:p-8 flex flex-col gap-7">
                <form onSubmit={handleSignIn} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#43467F]">
                            Vektor6
                        </span>
                        <HeaderComponents
                            name="Connexion"
                            message="Suivi de notes, moyennes exactes et bilan de promotion."
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        <ConnexionInput
                            label="E-mail"
                            role="email"
                            name="nom@exemple.com"
                            value={email}
                            onChange={setEmail}
                        />
                        <ConnexionInput
                            label="Mot de passe"
                            role="password"
                            name="••••••••"
                            icon="eye-off"
                            value={password}
                            onChange={setPassword}
                        />
                    </div>

                    <div className="flex flex-col gap-4 pt-1">
                        <Sign
                            name={loading ? "Connexion..." : "Se connecter"}
                        />

                        {message && (
                            <div
                                className={`text-center text-xs font-medium px-3.5 py-2.5 rounded-xl border transition-all ${
                                    message.includes("réussie")
                                        ? "bg-emerald-50/80 text-emerald-800 border-emerald-200/80"
                                        : "bg-red-50/70 text-red-800 border-red-200/70"
                                }`}
                            >
                                {message}
                            </div>
                        )}

                        <BreakLine />
                        <ButtonLine />
                    </div>
                </form>

                <div className="pt-4 border-t border-neutral-100 w-full flex justify-center">
                    <LinkConnexion
                        href="/register"
                        name="Pas encore de compte ? S'inscrire"
                    />
                </div>
            </div>
        </main>
    );
}