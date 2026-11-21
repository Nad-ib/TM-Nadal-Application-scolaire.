"use client";

import useSWR from "swr";
import { useAuth } from "@/context/AuthContext";
import IndividualNoteCase from "./IndividualNoteCase";
import { getLatestBranches } from "@/Backend/services/branches";
import { FolderKanban } from "lucide-react";

export default function NotesDashboard() {
	const { user, loading: authLoading } = useAuth();

	const { data: latestBranches, isLoading } = useSWR(
		user ? ["dashboard-latest-branches", user.id] : null,
		() => getLatestBranches(3),
		{
			revalidateOnFocus: false,
			dedupingInterval: 5000,
		},
	);

	const showLoader = (authLoading || isLoading) && latestBranches === undefined;

	return (
		<div className="p-3.5 flex flex-col bg-white w-full h-full justify-between overflow-hidden select-none rounded-2xl border border-neutral-200/80 shadow-xs">
			<div className="w-full flex items-center justify-between shrink-0">
				<div className="flex items-center gap-2 min-w-0">
					<div className="p-1.5 bg-indigo-50/80 rounded-lg text-[#43467F] shrink-0">
						<FolderKanban size={14} />
					</div>
					<span className="text-[11px] font-semibold text-neutral-500 tracking-wider uppercase truncate">
						Branches récentes
					</span>
				</div>
				<span className="text-[11px] font-medium text-neutral-400 shrink-0">
					Voir tout
				</span>
			</div>

			<div className="mt-3 w-full flex-1 min-h-0">
				{showLoader ? (
					<div className="grid grid-cols-3 gap-2.5 w-full">
						{[0, 1, 2].map((i) => (
							<div
								key={i}
								className="h-24 rounded-xl bg-neutral-100/80 animate-pulse"
							/>
						))}
					</div>
				) : latestBranches && latestBranches.length > 0 ? (
					<div className="grid grid-cols-3 gap-2.5 w-full h-full">
						{latestBranches.map((b) => (
							<div key={b.id} className="min-w-0 flex justify-center h-full">
								<IndividualNoteCase
									title={b.name}
									icon={b.icon}
									value={b.average}
								/>
							</div>
						))}
					</div>
				) : (
					<div className="w-full py-6 text-center rounded-xl bg-neutral-50 border border-dashed border-neutral-200">
						<span className="text-xs text-neutral-400 font-medium">
							Aucune branche enregistrée
						</span>
					</div>
				)}
			</div>
		</div>
	);
}
