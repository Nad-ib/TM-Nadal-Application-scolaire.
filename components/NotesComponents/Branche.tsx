"use client";

import BranchHeadLine from "./BrancheComponents/BranchHeadLine";
import ProgressBar from "./BrancheComponents/ProgressBar";

interface BrancheProps {
	id: string;
	title: string;
	icon: string;
	note: number;
	trend: 1 | 0 | -1;
	onIconUpdate: (newIcon: string) => void;
}

export default function Branche({
	id,
	title,
	icon,
	note,
	trend,
	onIconUpdate,
}: BrancheProps) {
	return (
		<div className="w-full max-w-md p-5 bg-white rounded-xl border border-gray-100 shadow-sm h-auto flex flex-col">
			<BranchHeadLine
				branchId={id}
				icon={icon}
				title={title}
				value={trend}
				onIconUpdate={onIconUpdate}
			/>
			<div className="flex items-center gap-6">
				<span className="text-4xl font-semibold text-gray-800 leading-none tabular-nums shrink-0">
					{Number(note).toFixed(2)}
				</span>
				<ProgressBar value={note} />
			</div>
		</div>
	);
}