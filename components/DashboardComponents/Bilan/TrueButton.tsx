"use client";

import { Check } from "lucide-react";

export default function TrueButton() {
	return (
		<span
			aria-label="Objectif atteint"
			className="w-5 h-5 rounded-full bg-emerald-50/90 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0"
		>
			<Check size={11} strokeWidth={2.5} />
		</span>
	);
}