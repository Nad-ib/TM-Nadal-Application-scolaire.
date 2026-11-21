"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import Avatar from "./Avatar";

interface HeadInfosProps {
	name: string;
	avatarUrl?: string;
}

export default function HeadInfos({ name, avatarUrl }: HeadInfosProps) {
	return (
		<div className="flex items-center justify-between w-full pt-1">
			<div className="flex flex-col min-w-0 pr-3">
				<span className="text-xs font-medium text-neutral-400">
					Content de te revoir,
				</span>
				<h1 className="text-xl font-bold text-neutral-900 tracking-tight truncate">
					{name || "Étudiant"}
				</h1>
			</div>

			<div className="flex items-center gap-2.5 shrink-0">
				<Avatar url={avatarUrl} />

				<Link
					href="/settings"
					prefetch={false}
					className="w-10 h-10 bg-white hover:bg-neutral-100 rounded-xl border border-neutral-200/80 shadow-xs text-neutral-700 active:scale-95 transition-all flex items-center justify-center"
					aria-label="Paramètres"
				>
					<Icon icon="lucide:settings" className="text-[18px]" />
				</Link>
			</div>
		</div>
	);
}