"use client";

import { Check, AlertCircle } from "lucide-react";

interface BilanStatusBannerProps {
    isYearPromoted: boolean;
    branchCount: number;
}

export default function BilanStatusBanner({
    isYearPromoted,
    branchCount,
}: BilanStatusBannerProps) {
    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
            <div className="flex items-start gap-3.5">
                <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isYearPromoted
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-rose-50 text-rose-600 border border-rose-100"
                    }`}
                >
                    {isYearPromoted ? (
                        <Check size={20} strokeWidth={2.5} />
                    ) : (
                        <AlertCircle size={20} strokeWidth={2.2} />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h2 className="text-base font-bold text-slate-900 tracking-tight">
                            {isYearPromoted
                                ? "Promotion validée"
                                : "Critères pas encore atteints"}
                        </h2>
                        <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md shrink-0 tabular-nums">
                            {branchCount} {branchCount > 1 ? "branches" : "branche"}
                        </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {isYearPromoted
                            ? "Tes moyennes actuelles remplissent toutes les conditions pour passer l'année."
                            : "Au moins un critère de promotion n'est pas encore validé avec tes notes actuelles."}
                    </p>
                </div>
            </div>
        </div>
    );
}