"use client";

import { Trophy } from "lucide-react";
import { getLevelFromXp } from "@/Backend/services/gamification";

interface TopPlayerCardProps {
    topPlayer?: {
        id: string;
        gamertag: string;
        xp: number;
    } | null;
}

export default function TopPlayerCard({ topPlayer }: TopPlayerCardProps) {
    if (!topPlayer) return null;

    return (
        <div className="p-4 bg-white border border-slate-200/80 rounded-2xl flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50/80 px-2.5 py-1 rounded-full">
                    <Trophy size={13} strokeWidth={2} />
                    <span>En tête du classement</span>
                </div>
                <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                    Niv. {getLevelFromXp(topPlayer.xp)}
                </span>
            </div>

            <div className="flex items-baseline justify-between pt-0.5">
                <span className="text-lg font-semibold text-slate-900 tracking-tight truncate">
                    {topPlayer.gamertag}
                </span>
                <span className="text-xs font-medium text-slate-400 shrink-0">
                    {topPlayer.xp} XP
                </span>
            </div>
        </div>
    );
}