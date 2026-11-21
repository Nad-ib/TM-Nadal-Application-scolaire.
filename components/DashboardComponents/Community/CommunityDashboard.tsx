"use client";

import { useMemo } from "react";
import useSWR from "swr";
import { Trophy } from "lucide-react";
import { getLeaderboard } from "@/Backend/services/gamification";

interface RankedUser {
	id: string;
	name: string;
	points: string;
	rank: number;
	badgeStyle: string;
}

function formatCompactXp(xp: number): string {
	if (xp >= 1_000_000) return `${(xp / 1_000_000).toFixed(1)}M`;
	if (xp >= 1_000) return `${(xp / 1_000).toFixed(1)}k`;
	return `${xp}`;
}

export default function CommunityDashboard() {
	const { data: leaderboard, isLoading } = useSWR(
		"leaderboard",
		getLeaderboard,
		{
			revalidateOnFocus: false,
			dedupingInterval: 10000,
		}
	);

	const topUsers = useMemo<RankedUser[]>(() => {
		if (!leaderboard || leaderboard.length === 0) return [];

		return leaderboard.slice(0, 3).map((user, index) => {
			const rank = index + 1;

			let badgeStyle = "bg-neutral-100 text-neutral-600";
			if (rank === 1) {
				badgeStyle = "bg-amber-100/80 text-amber-800";
			} else if (rank === 3) {
				badgeStyle = "bg-orange-100/70 text-orange-800";
			}

			return {
				id: user.id,
				name: user.gamertag || "Anonyme",
				points: formatCompactXp(user.xp ?? 0),
				rank,
				badgeStyle,
			};
		});
	}, [leaderboard]);

	return (
		<div className="p-3.5 flex flex-col bg-white w-full h-full justify-between overflow-hidden select-none rounded-2xl border border-neutral-200/80 shadow-xs">
			<div className="w-full flex items-center gap-2 shrink-0">
				<div className="p-1.5 bg-indigo-50/80 rounded-lg text-[#43467F] shrink-0">
					<Trophy size={14} />
				</div>
				<span className="text-[11px] font-semibold text-neutral-500 tracking-wider uppercase truncate">
					Classement
				</span>
			</div>

			<div className="mt-2.5 flex-1 flex flex-col justify-center min-h-0">
				{isLoading && leaderboard === undefined ? (
					<div className="flex flex-col gap-1.5">
						{[0, 1, 2].map((i) => (
							<div
								key={i}
								className="h-5 rounded-md bg-neutral-100/80 animate-pulse"
							/>
						))}
					</div>
				) : topUsers.length > 0 ? (
					<div className="flex flex-col gap-1.5 w-full">
						{topUsers.map((user) => (
							<div
								key={user.id}
								className="flex items-center justify-between gap-2 min-w-0"
							>
								<div className="flex items-center gap-2 min-w-0">
									<span
										className={`w-4 h-4 rounded-md text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums ${user.badgeStyle}`}
									>
										{user.rank}
									</span>
									<span className="text-xs font-medium text-neutral-800 truncate">
										{user.name}
									</span>
								</div>

								<span className="text-[11px] font-semibold text-neutral-400 tabular-nums shrink-0">
									{user.points}
								</span>
							</div>
						))}
					</div>
				) : (
					<span className="text-xs text-neutral-400 text-center">
						Aucun joueur
					</span>
				)}
			</div>
		</div>
	);
}