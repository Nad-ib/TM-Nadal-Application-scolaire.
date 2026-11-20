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
		}
	);

	const showLoader = (authLoading || isLoading) && latestBranches === undefined;

	return (
		<div className="px-3 py-2.5 flex flex-col shadow-nadal bg-white w-full h-full justify-between overflow-hidden select-none rounded-xl border border-gray-50">
			<div className="w-full flex items-center gap-2 shrink-0">
				<div className="p-1 bg-indigo-50 rounded-lg text-[#43467F] shrink-0">
					<FolderKanban size={14} />
				</div>
				<span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase truncate">
					Newest fields
				</span>
			</div>
			<div className="flex justify-between items-center gap-2 w-full flex-1 mt-2 min-h-0 h-full">
				{showLoader ? (
					<div className="w-full text-center py-2">
						<div className="text-gray-400 text-[10px] font-medium animate-pulse">
							Chargement...
						</div>
					</div>
				) : latestBranches && latestBranches.length > 0 ? (
					latestBranches.map((b) => (
						<div
							key={b.id}
							className="flex-1 min-w-0 flex justify-center h-full">
							<IndividualNoteCase
								title={b.name}
								icon={b.icon}
								value={b.average}
							/>
						</div>
					))
				) : (
					<div className="w-full text-center py-2">
						<div className="text-gray-400 text-[10px] font-medium italic">
							Aucune branche
						</div>
					</div>
				)}
			</div>
		</div>
	);
}