"use client";

import useSWR from "swr";
import { useAuth } from "@/context/AuthContext";
import { getLeaderboard } from "@/Backend/services/gamification";
import CommunityHeader from "@/components/Community/CommunityHeader";
import TopPlayerCard from "@/components/Community/TopPlayerCard";
import LeaderboardTable from "@/components/Community/LeaderboardTable";

interface LeaderboardUser {
    id: string;
    gamertag: string;
    xp: number;
}

export default function Community() {
    const { user, loading: authLoading } = useAuth();

    const { data: leaderboard = [], isLoading } = useSWR<LeaderboardUser[]>(
        "leaderboard",
        async () => (await getLeaderboard()) || [],
        {
            revalidateOnFocus: false,
            dedupingInterval: 15000,
        }
    );

    const loading = authLoading || isLoading;

    if (loading) {
        return (
            <main className="bg-[#FAFAFA] w-full min-h-screen antialiased">
                <div className="w-full max-w-md mx-auto px-4 pt-6 pb-16 flex flex-col gap-5 animate-pulse">
                    <div className="flex flex-col gap-4 pb-3.5 border-b border-slate-200/70">
                        <div className="flex items-center justify-between">
                            <div className="h-5 w-16 bg-slate-200/70 rounded-md" />
                            <div className="h-7 w-24 bg-slate-200/70 rounded-full" />
                        </div>
                        <div className="h-7 w-36 bg-slate-200/70 rounded-lg" />
                    </div>

                    <div className="h-24 bg-white border border-slate-200/70 rounded-2xl p-4 flex flex-col justify-between">
                        <div className="flex justify-between">
                            <div className="h-5 w-32 bg-slate-200/70 rounded-full" />
                            <div className="h-5 w-14 bg-slate-200/70 rounded-full" />
                        </div>
                        <div className="h-5 w-28 bg-slate-200/70 rounded-md" />
                    </div>

                    <div className="bg-white border border-slate-200/70 rounded-2xl overflow-hidden">
                        <div className="h-10 bg-slate-100/80 border-b border-slate-200/60" />
                        <div className="p-4 flex flex-col gap-4">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="h-4 w-32 bg-slate-200/60 rounded" />
                                    <div className="h-4 w-16 bg-slate-200/60 rounded" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    const topPlayer = leaderboard[0];

    return (
        <main className="bg-[#FAFAFA] w-full min-h-screen text-slate-900 antialiased overflow-x-hidden">
            <div className="w-full max-w-md mx-auto px-4 pt-5 pb-16 flex flex-col gap-5">
                <CommunityHeader activeCount={leaderboard.length} />
                <TopPlayerCard topPlayer={topPlayer} />
                <LeaderboardTable
                    leaderboard={leaderboard}
                    currentUserId={user?.id ?? null}
                />
            </div>
        </main>
    );
}