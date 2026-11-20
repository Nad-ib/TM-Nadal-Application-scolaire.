"use client";

import { ChevronLeft, Users } from "lucide-react";
import { useRouter } from "next/navigation";

interface CommunityHeaderProps {
	activeCount: number;
}

export default function CommunityHeader({ activeCount }: CommunityHeaderProps) {
	const router = useRouter();

	return (
		<header className="flex flex-col gap-4 w-full pt-1 pb-2">
			<div className="flex items-center justify-between">
				<button
					type="button"
					onClick={() => router.back()}
					className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer -ml-1.5 px-2 py-1 rounded-lg hover:bg-slate-200/50 active:scale-95">
					<ChevronLeft size={18} strokeWidth={2} />
					<span>Retour</span>
				</button>

				<div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200/80 px-3 py-1.5 rounded-full">
					<Users size={13} strokeWidth={2} className="text-slate-400" />
					<span>{activeCount} actifs</span>
				</div>
			</div>

			<div className="flex items-baseline justify-between border-b border-slate-200/70 pb-3.5">
				<h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
					Communauté
				</h1>
				<span className="text-xs font-medium text-slate-400">Réseau</span>
			</div>
		</header>
	);
}
