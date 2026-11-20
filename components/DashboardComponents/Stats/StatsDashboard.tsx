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

	return (
		<div className="px-3 py-2.5 flex flex-col shadow-nadal bg-white w-full h-full justify-between overflow-hidden select-none rounded-xl border border-gray-50">
			<div className="w-full flex items-center gap-2 shrink-0">
				<div className="p-1 bg-indigo-50 rounded-lg text-[#43467F] shrink-0">
					<Award size={14} />
				</div>
				<span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase truncate">
					Progression
				</span>
			</div>

			<div className="flex items-center justify-center flex-1 mt-2 w-full min-h-0">
				{showLoader ? (
					<div className="text-gray-400 text-[10px] font-medium animate-pulse">
						Chargement...
					</div>
				) : (
					<div className="flex items-center justify-center scale-100">
						<CircularProgress
							percentage={xpPercentage}
							level={currentLevel}
							size={54}
						/>
					</div>
				)}
			</div>
		</div>
	);
}