export default function BreakLine() {
	return (
		<div className="w-full flex flex-row justify-center items-center gap-4 py-1 select-none">
			<div className="flex-1 h-px bg-neutral-200/70" />
			<span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
				Ou avec
			</span>
			<div className="flex-1 h-px bg-neutral-200/70" />
		</div>
	);
}