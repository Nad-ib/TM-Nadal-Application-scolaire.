"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/Backend/lib/supabase";
import { generateSecureObjectives } from "@/Backend/services/objectives";
import { processReferralReward } from "@/Backend/services/referral";

import HeaderComponents from "@/components/RegisterComponents/HeaderComponent";
import ConnexionInput from "@/components/RegisterComponents/Connexion/ConnexionInput";
import Sign from "@/components/RegisterComponents/Sign";
import BreakLine from "@/components/RegisterComponents/BreakLine";
import LinkConnexion from "@/components/RegisterComponents/LinkConnexion";
import ButtonLine from "@/components/RegisterComponents/OtherConnexionButton.tsx/ButtonLine";

export default function Register() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [passwordVerify, setPasswordVerify] = useState("");
	const [referralCode, setReferralCode] = useState("");
	const [message, setMessage] = useState("");
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const params = new URLSearchParams(window.location.search);
			const refParam = params.get("ref");
			if (refParam) {
				setReferralCode(refParam);
			}
		}
	}, []);

	const handleSignUp = async (e?: React.FormEvent) => {
		if (e) e.preventDefault();

		if (!email || !password || !passwordVerify) {
			setMessage("Veuillez remplir tous les champs obligatoires.");
			return;
		}

		if (password !== passwordVerify) {
			setMessage("Les mots de passe ne correspondent pas.");
			return;
		}

		if (password.length < 6) {
			setMessage("Le mot de passe doit contenir au moins 6 caractères.");
			return;
		}

		setLoading(true);
		setMessage("");

		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: {
					referrer_id: referralCode.trim() || null,
				},
			},
		});

		if (error) {
			const errorMsg =
				error.message === "User already registered"
					? "Un compte existe déjà avec cet e-mail."
					: error.message;
			setMessage(errorMsg);
			setLoading(false);
		} else {
			if (data?.user) {
				await generateSecureObjectives(data.user.id);

				const cleanReferralCode = referralCode.trim();
				if (cleanReferralCode && cleanReferralCode !== data.user.id) {
					await processReferralReward({
						referrerId: cleanReferralCode,
						referredId: data.user.id,
					});
				}
			}

			setMessage("Inscription réussie. Redirection...");
			setTimeout(() => {
				window.location.href = "/dashboard";
			}, 1500);
		}
	};

	return (
		<main className="min-h-dvh w-full bg-neutral-50 text-neutral-900 select-none antialiased flex flex-col justify-center items-center px-4 py-8">
			<div className="w-full max-w-md bg-white rounded-2xl border border-neutral-200/80 shadow-xs p-6 sm:p-8 flex flex-col gap-7">
				<form onSubmit={handleSignUp} className="flex flex-col gap-6">
					<div className="flex flex-col gap-2">
						<span className="text-xs font-bold uppercase tracking-widest text-[#43467F]">
							Vektor6
						</span>
						<HeaderComponents
							name="Inscription"
							message="Crée ton compte pour suivre tes moyennes et objectifs."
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
						<ConnexionInput
							label="Confirmer le mot de passe"
							role="password"
							name="••••••••"
							icon="eye-off"
							value={passwordVerify}
							onChange={setPasswordVerify}
						/>
						<ConnexionInput
							label="Code de parrainage (optionnel)"
							role="text"
							name="Code d'invitation"
							value={referralCode}
							onChange={setReferralCode}
						/>
					</div>

					<div className="flex flex-col gap-4 pt-1">
						<Sign name={loading ? "Inscription..." : "S'inscrire"} />

						{message && (
							<div
								className={`text-center text-xs font-medium px-3.5 py-2.5 rounded-xl border transition-all ${
									message.includes("réussie")
										? "bg-emerald-50/80 text-emerald-800 border-emerald-200/80"
										: "bg-red-50/70 text-red-800 border-red-200/70"
								}`}>
								{message}
							</div>
						)}

						<BreakLine />
						<ButtonLine />
					</div>
				</form>

				<div className="pt-4 border-t border-neutral-100 w-full flex justify-center">
					<LinkConnexion href="/" name="Déjà un compte ? Se connecter" />
				</div>
			</div>
		</main>
	);
}
