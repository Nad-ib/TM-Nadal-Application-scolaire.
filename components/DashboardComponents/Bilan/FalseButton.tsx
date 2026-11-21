"use client";

export default function FalseButton() {
	return (
		<span
			aria-label="Objectif en cours"
			className="w-5 h-5 rounded-full bg-neutral-100 border border-neutral-200/80 flex items-center justify-center shrink-0"
		>
			<span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
		</span>
	);
}