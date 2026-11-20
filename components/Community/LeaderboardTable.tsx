"use client";

import { Users } from "lucide-react";
import LeaderboardTableRow from "./LeaderboardTableRow";

interface LeaderboardUser {
    id: string;
    gamertag: string;
    xp: number;
}

interface LeaderboardTableProps {
    leaderboard: LeaderboardUser[];
    currentUserId: string | null;
}

export default function LeaderboardTable({ leaderboard, currentUserId }: LeaderboardTableProps) {
    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden">
            <div className="flex items-center px-4 py-3 bg-slate-50/80 border-b border-slate-200/60 text-xs font-medium text-slate-500">
                <span className="w-10">Rang</span>
                <span className="flex-1">Membre</span>
                <span className="w-14 text-right">Niveau</span>
                <span className="w-20 text-right">XP</span>
            </div>

            <div className="divide-y divide-slate-100 px-3 py-1 max-h-[calc(100vh-280px)] overflow-y-auto">
                {leaderboard.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-14 px-4 text-center">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-3 text-slate-400">
                            <Users size={18} strokeWidth={1.75} />
                        </div>
                        <p className="text-sm font-medium text-slate-700">Aucun membre classé</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                            Les joueurs apparaîtront ici dès leurs premiers points.
                        </p>
                    </div>
                ) : (
                    leaderboard.map((user, index) => (
                        <LeaderboardTableRow
                            key={user.id}
                            user={user}
                            index={index}
                            isMe={user.id === currentUserId}
                        />
                    ))
                )}
            </div>
        </div>
    );
}