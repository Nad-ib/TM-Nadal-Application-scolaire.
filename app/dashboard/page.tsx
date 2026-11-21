"use client";

import useSWR from "swr";
import Link from "next/link";
import HeadInfos from "@/components/DashboardComponents/HeaderComponents/HeadInfos";
import NotesDashboard from "@/components/DashboardComponents/Notes/NotesDashboard";
// import GraphDashboard from "@/components/DashboardComponents/Graph/GraphDashboard";
import CommunityDashboard from "@/components/DashboardComponents/Community/CommunityDashboard";
import StatsDashboard from "@/components/DashboardComponents/Stats/StatsDashboard";
import BilanDashboard from "@/components/DashboardComponents/Bilan/BilanDashboard";

import { useAuth } from "@/context/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import {
	getDashboardObjectives,
	UserObjective,
	computeLocalObjectiveValue,
} from "@/Backend/services/bilan";
import {
	fetchBranchesWithData,
	fetchCustomGroupsWithData,
} from "@/Backend/services/branches";

export default function Dashboard() {
	const { user } = useAuth();
	const { name, avatarUrl } = useProfile();

	const { data: recentObjectives = [] } = useSWR<UserObjective[]>(
		user ? ["dashboard-bilan", user.id] : null,
		async () => {
			const [objectivesData, branchesData, groupsData] = await Promise.all([
				getDashboardObjectives(user!.id),
				fetchBranchesWithData(),
				fetchCustomGroupsWithData(user!.id),
			]);

			const computed = (objectivesData || []).map((obj) => {
				const realValue = computeLocalObjectiveValue(
					obj,
					branchesData || [],
					groupsData || [],
				);
				return {
					...obj,
					current_value: realValue,
				};
			});

			return [...computed].reverse().slice(0, 3);
		},
		{
			revalidateOnFocus: false,
			dedupingInterval: 1000,
		},
	);

	return (
		<main className="min-h-dvh w-full bg-neutral-50 text-neutral-900 flex flex-col">
			<div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between px-4 pt-4 pb-6 gap-6 bg-white relative">
				<div className="flex flex-col gap-5">
					<header className="shrink-0">
						<HeadInfos name={name} avatarUrl={avatarUrl} />
					</header>

					<section
						aria-label="Vue d'ensemble"
						className="flex flex-col gap-3.5">
						<Link
							href="/Branches"
							prefetch={false}
							className="block w-full rounded-2xl transition-transform duration-150 ease-out active:scale-[0.985]">
							<NotesDashboard />
						</Link>

						{/*
                        <Link
                            href="/graph"
                            prefetch={false}
                            className="block w-full rounded-2xl overflow-hidden transition-transform duration-150 ease-out active:scale-[0.985]"
                        >
                            <GraphDashboard />
                        </Link>
                        */}

					
						<div className="grid grid-rows-2 gap-3">
							<Link
								href="/community"
								prefetch={false}
								className="flex flex-col min-h-30 rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]">
								<CommunityDashboard />
							</Link>

							<Link
								href="/stats"
								prefetch={false}
								className="flex flex-col min-h-30 rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]">
								<StatsDashboard />
							</Link>
						</div>

						{/* Suivi des objectifs */}
						<div className="pt-1 flex flex-col gap-2">
							<div className="flex items-center justify-between px-1">
								<span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
									Suivi &amp; objectifs
								</span>
								<Link
									href="/bilan"
									prefetch={false}
									className="text-xs font-medium text-neutral-500 hover:text-neutral-900">
									Tout voir
								</Link>
							</div>

							<Link
								href="/bilan"
								prefetch={false}
								className="block w-full rounded-2xl transition-transform duration-150 ease-out active:scale-[0.985]">
								<BilanDashboard data={{ objectives: recentObjectives }} />
							</Link>
						</div>
					</section>
				</div>

				
				<footer className="pt-5 shrink-0 bottom-0  sticky bg-white pb-3">
					<div className="grid grid-cols-5 gap-2.5">
						<Link
							href="/Branches"
							prefetch={false}
							className="col-span-3 h-12 rounded-xl bg-neutral-900 text-white text-sm font-medium flex items-center justify-center gap-2 shadow-xs transition-transform duration-150 ease-out active:scale-[0.98]">
							<svg
								className="w-4 h-4 stroke-[2.2]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round">
								<path d="M12 5v14M5 12h14" />
							</svg>
							<span>Saisir une note</span>
						</Link>

						<Link
							href="/bilan"
							prefetch={false}
							className="col-span-2 h-12 rounded-xl bg-white border border-neutral-200/90 text-neutral-800 text-sm font-medium flex items-center justify-center transition-transform duration-150 ease-out active:scale-[0.98]">
							Objectifs
						</Link>
					</div>
				</footer>
			</div>
		</main>
	);
}
