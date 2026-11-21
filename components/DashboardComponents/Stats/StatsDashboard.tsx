"use client";

import useSWR from "swr";
import { useAuth } from "@/context/AuthContext";
import {
	getUserGamification,
	getXpPercentage,
	getLevelFromXp,
} from "@/Backend/services/gamification";
import CircularProgress from "./CircularProgress";
import { Award } from "lucide-react";

interface GamificationStats {
	xp: number;
}

export default function StatsDashboard() {
	const { user, loading: authLoading } = useAuth();

	const { data: stats, isLoading } = useSWR<GamificationStats | null>(
		user ? ["dashboard-stats", user.id] : null,
		() => getUserGamification(user!.id),
		{
			revalidateOnFocus: false,
			dedupingInterval: 5000,
		}
	);

	const showLoader = (authLoading || isLoading) && stats === undefined;
	const currentLevel = getLevelFromXp(stats?.xp ?? 0) ?? 1;
	const xpPercentage = stats ? getXpPercentage(stats.xp) : 0;
	const displayPercent =
		xpPercentage <= 1
			? Math.round(xpPercentage * 100)
			: Math.round(xpPercentage);

	return (
		<div className="p-3.5 flex flex-col bg-white w-full h-full justify-between overflow-hidden select-none rounded-2xl border border-neutral-200/80 shadow-xs">
			<div className="w-full flex items-center gap-2 shrink-0">
				<div className="p-1.5 bg-indigo-50/80 rounded-lg text-[#43467F] shrink-0">
					<Award size={14} />
				</div>
				<span className="text-[11px] font-semibold text-neutral-500 tracking-wider uppercase truncate">
					Progression
				</span>
			</div>

			<div className="mt-2.5 flex-1 flex items-center min-h-0">
				{showLoader ? (
					<div className="flex items-center gap-3 w-full">
						<div className="w-13.5 h-13.5 rounded-full bg-neutral-100/80 animate-pulse shrink-0" />
						<div className="flex flex-col gap-1.5 flex-1">
							<div className="h-3.5 w-16 rounded bg-neutral-100/80 animate-pulse" />
							<div className="h-3 w-12 rounded bg-neutral-100/80 animate-pulse" />
						</div>
					</div>
				) : (
					<div className="flex items-center gap-3 min-w-0 w-full">
						<div className="shrink-0">
							<CircularProgress
								percentage={xpPercentage}
								level={currentLevel}
								size={54}
								strokeWidth={5.5}
							/>
						</div>
						<div className="flex flex-col min-w-0">
							<span className="text-sm font-bold text-neutral-900 leading-tight truncate">
								Niveau {currentLevel}
							</span>
							<span className="text-[11px] font-medium text-neutral-400 mt-0.5 tabular-nums truncate">
								{displayPercent}% complété
							</span>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}