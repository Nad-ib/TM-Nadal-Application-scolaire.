"use client";

import { use } from "react";
import useSWR, { mutate as globalMutate } from "swr";
import { supabase } from "@/Backend/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import NoteItem from "@/components/Resultat/NoteItem";
import AddNoteToSeriesCard from "@/components/AddNoteToSeriesCard";
import SwipeToDelete from "@/components/SwipeToDelete";
import { getSeriesAverage } from "@/Backend/services/branches";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface SeriesCache {
    series: any | null;
    average: number | null;
    subNotes: any[];
}

export default function SeriesDetailPage({
    params,
}: {
    params: Promise<{ seriesId: string }>;
}) {
    const { seriesId } = use(params);
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();

    const decodedParam = decodeURIComponent(seriesId);

    const currentPeriod = new Date().toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
    });

    const { data, isLoading, mutate } = useSWR<SeriesCache>(
        user ? ["series-detail", user.id, decodedParam] : null,
        async () => {
            const { data: series } = await supabase
                .from("notes")
                .select("*")
                .or(`id.eq.${decodedParam},title.ilike.${decodedParam}`)
                .eq("is_group", true)
                .maybeSingle();

            if (!series) {
                return { series: null, average: null, subNotes: [] };
            }

            const [avg, { data: notes }] = await Promise.all([
                getSeriesAverage(series.id),
                supabase
                    .from("notes")
                    .select("*")
                    .eq("parent_id", series.id)
                    .order("created_at", { ascending: true }),
            ]);

            return {
                series,
                average: avg,
                subNotes: notes || [],
            };
        },
        {
            revalidateOnFocus: false,
            dedupingInterval: 1000,
        },
    );

    const seriesData = data?.series ?? null;
    const average = data?.average ?? null;
    const subNotes = data?.subNotes ?? [];
    const loading = authLoading || isLoading;

    const invalidateRelatedCaches = () => {
        globalMutate(
            (key) =>
                Array.isArray(key) &&
                ["branch-detail", "branches-page", "dashboard-bilan"].includes(key[0]),
        );
    };

    const handleNoteAdded = async () => {
        await mutate();
        invalidateRelatedCaches();
    };

    const handleDeleteSubNote = async (id: string) => {
        try {
            mutate(
                (current) =>
                    current
                        ? {
                              ...current,
                              subNotes: current.subNotes.filter((n) => n.id !== id),
                          }
                        : current,
                false,
            );

            const { error } = await supabase.from("notes").delete().eq("id", id);
            if (error) throw error;

            await mutate();
            invalidateRelatedCaches();
        } catch (error) {
            console.error(error);
            mutate();
        }
    };

    return (
        <div className="min-h-screen bg-white pb-20 select-none antialiased overflow-x-hidden">
            <div className="max-w-md mx-auto p-6 flex flex-col gap-6">
                <div className="flex items-center justify-between w-full py-4 border-b border-slate-200/60 mb-2">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => router.back()}
                            className="p-2.5 bg-white border border-slate-200/80 rounded-xl text-slate-500 shadow-xs hover:text-slate-800 active:scale-95 transition-all cursor-pointer"
                        >
                            <ChevronLeft size={16} strokeWidth={2.5} />
                        </button>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black tracking-widest text-indigo-500 uppercase">
                                Séries
                            </span>
                            <h1 className="text-base font-black text-slate-900 tracking-tight -mt-0.5">
                                Détails Évaluation
                            </h1>
                        </div>
                    </div>

                    <div className="text-[10px] font-black text-slate-600 bg-white border border-slate-200/80 p-2.5 rounded-xl uppercase tracking-wider shadow-xs h-9 flex items-center justify-center">
                        {currentPeriod}
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest ml-1">
                        Résumé de la série
                    </span>
                    {seriesData ? (
                        <NoteItem
                            id={seriesData.id}
                            title={seriesData.title}
                            note={average}
                            weight={seriesData.weight}
                            date={new Date(seriesData.created_at).toLocaleDateString()}
                            is_group={false}
                        />
                    ) : !loading ? (
                        <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm border border-red-100">
                            Série "{decodedParam}" introuvable.
                        </div>
                    ) : (
                        <div className="h-24 w-full bg-gray-100 animate-pulse rounded-2xl" />
                    )}
                </div>

                <hr className="border-gray-100" />

                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1 ml-1">
                        <h2 className="text-lg font-bold text-gray-800">Évaluations</h2>
                        <p className="text-sm text-gray-500">
                            Détails des notes de ce groupe
                        </p>
                    </div>
                    {!loading && seriesData && (
                        <AddNoteToSeriesCard
                            branchId={seriesData.branch_id}
                            seriesId={seriesData.id}
                            onNoteAdded={handleNoteAdded}
                        />
                    )}
                    {loading ? (
                        <p className="text-center text-gray-400 mt-4">Chargement...</p>
                    ) : subNotes.length > 0 ? (
                        subNotes.map((n) => (
                            <SwipeToDelete
                                key={n.id}
                                onDelete={() => handleDeleteSubNote(n.id)}
                            >
                                <NoteItem
                                    id={n.id}
                                    title={n.title}
                                    note={n.value}
                                    weight={n.weight}
                                    date={new Date(n.created_at).toLocaleDateString()}
                                    is_group={false}
                                />
                            </SwipeToDelete>
                        ))
                    ) : (
                        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                            <p className="text-gray-400">Aucune note dans cette série.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}