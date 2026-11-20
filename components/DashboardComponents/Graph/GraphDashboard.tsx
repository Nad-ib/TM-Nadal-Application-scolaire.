"use client";

import useSWR from "swr";
import { useAuth } from "@/context/AuthContext";
import NoteChart from "./Graph";
import { TrendingUp } from "lucide-react";
import { getMonthlyAverages } from "@/Backend/services/branches";

export default function GraphDashboard() {
	const { user, loading: authLoading } = useAuth();

	const { data: chartData, isLoading } = useSWR<{ name: string; avg: number }[]>(
		user ? ["graph-monthly-averages", user.id] : null,
		async () => (await getMonthlyAverages(user!.id)) || [],
		{
			revalidateOnFocus: false,
			dedupingInterval: 5000,
		}
	);

	const showLoader = (authLoading || isLoading) && chartData === undefined;

	return (
		<div className="px-4 py-3 flex flex-col shadow-nadal bg-white w-full h-full justify-between overflow-hidden select-none rounded-xl border border-gray-50">
			<div className="w-full flex items-center gap-2 shrink-0">
				<div className="p-1 bg-indigo-50 rounded-lg text-[#43467F] shrink-0">
					<TrendingUp size={14} />
				</div>
				<span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase truncate">
					Évolution des notes
				</span>
			</div>
			<div className="w-full flex-1 min-h-0 mt-2">
				{showLoader ? (
					<div className="h-full w-full flex items-center justify-center">
						<div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
					</div>
				) : (
					<NoteChart data={chartData || []} />
				)}
			</div>
		</div>
	);
}