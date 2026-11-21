"use client";

import TrueButton from "./TrueButton";
import FalseButton from "./FalseButton";
import { BookOpen } from "lucide-react";
import { UserObjective } from "@/Backend/services/bilan";

interface BilanDashboardProps {
	data: {
		objectives: UserObjective[];
	};
}

export default function BilanDashboard({ data }: BilanDashboardProps) {
	const objectivesList = data?.objectives || [];

	return (
		<div className="p-3.5 flex flex-col bg-white w-full h-auto justify-start overflow-hidden select-none rounded-2xl border border-neutral-200/80 shadow-xs">
			<div className="w-full flex items-center justify-between shrink-0">
				<div className="flex items-center gap-2 min-w-0">
					<div className="p-1.5 bg-indigo-50/80 rounded-lg text-[#43467F] shrink-0">
						<BookOpen size={14} />
					</div>
					<span className="text-[11px] font-semibold text-neutral-500 tracking-wider uppercase truncate">
						Bilan de promotion
					</span>
				</div>
				<span className="text-[11px] font-medium text-neutral-400 shrink-0">
					Détails
				</span>
			</div>

			<div className="flex flex-col gap-2 justify-start mt-3 w-full">
				{objectivesList.length === 0 ? (
					<div className="text-center py-5 rounded-xl bg-neutral-50 border border-dashed border-neutral-200">
						<span className="text-xs text-neutral-400 font-medium">
							Aucun objectif configuré
						</span>
					</div>
				) : (
					objectivesList.map((item) => {
						const currentVal = Number(item.current_value) || 0;
						const targetVal = Number(item.target_value) || 0;

						const isValid =
							item.operator === ">=" || item.operator === "min"
								? currentVal >= targetVal
								: currentVal <= targetVal;

						const displayOperator =
							item.operator === ">=" || item.operator === "min"
								? "min"
								: "max";

						const objectiveTitle =
							item.title || item.label || "Objectif";

						return (
							<div
								key={item.id}
								className="w-full flex justify-between items-center py-2 px-2.5 rounded-xl bg-neutral-50/80 border border-neutral-200/60 gap-3"
							>
								<div className="flex items-center gap-2.5 min-w-0 flex-1">
									{isValid ? <TrueButton /> : <FalseButton />}

									<div className="flex flex-col min-w-0">
										<span className="text-xs font-semibold text-neutral-800 truncate leading-snug">
											{objectiveTitle}
										</span>
										<span className="text-[10px] text-neutral-400 font-medium tabular-nums leading-tight mt-0.5">
											Cible : {displayOperator} {targetVal}
										</span>
									</div>
								</div>

								<span
									className={`text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 tabular-nums leading-none border ${
										isValid
											? "bg-emerald-50/70 text-emerald-800 border-emerald-200/60"
											: "bg-white text-neutral-800 border-neutral-200/80"
									}`}
								>
									{currentVal.toFixed(2)}
								</span>
							</div>
						);
					})
				)}
			</div>
		</div>
	);
}