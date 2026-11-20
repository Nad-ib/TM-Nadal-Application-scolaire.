import { supabase } from "../lib/supabase";

export const getBranches = async () => {
	const { data, error } = await supabase
		.from("branches")
		.select("*")
		.order("name", { ascending: true });
	if (error) throw error;
	return data;
};

export const createBranch = async (name: string, userId: string) => {
	const { data, error } = await supabase
		.from("branches")
		.insert([{ name: name, user_id: userId }])
		.select();
	if (error) throw error;
	return data;
};

export const deleteBranch = async (branchId: string) => {
	const { error } = await supabase.from("branches").delete().eq("id", branchId);
	if (error) throw error;
};

export const deleteNote = async (id: string) => {
	const { error } = await supabase.from("notes").delete().eq("id", id);
	if (error) throw error;
};

export const getBranchAverage = async (
	branchId: string,
): Promise<number | null> => {
	const { data, error } = await supabase
		.from("moyenne_branches")
		.select("moyenne_globale")
		.eq("branch_id", branchId)
		.maybeSingle();
	if (error || data?.moyenne_globale == null) return null;
	return Number(data.moyenne_globale);
};

export const getBranchTrend = async (branchId: string): Promise<number> => {
	const { data } = await supabase
		.from("branche_tendances")
		.select("tendance")
		.eq("branch_id", branchId)
		.maybeSingle();
	return data?.tendance != null ? Number(data.tendance) : 0;
};

export const getSeriesAverage = async (
	seriesId: string,
): Promise<number | null> => {
	const { data, error } = await supabase
		.from("moyennes_series")
		.select("moyenne_serie")
		.eq("parent_id", seriesId)
		.maybeSingle();
	if (error || data?.moyenne_serie == null) return null;
	return Number(data.moyenne_serie);
};

export const getGlobalAverage = async (): Promise<number> => {
	const { data } = await supabase
		.from("moyenne_generale")
		.select("moyenne_totale")
		.maybeSingle();
	return data?.moyenne_totale != null ? Number(data.moyenne_totale) : 0;
};

export const getLatestBranches = async (limit: number = 2) => {
	const { data } = await supabase
		.from("branches")
		.select("id, name, icon")
		.order("created_at", { ascending: false })
		.limit(limit);

	if (!data || data.length === 0) return [];

	const branchIds = data.map((b) => b.id);
	const { data: averages } = await supabase
		.from("moyenne_branches")
		.select("branch_id, moyenne_globale")
		.in("branch_id", branchIds);

	const avgMap = new Map(
		averages?.map((a) => [a.branch_id, Number(a.moyenne_globale)]) || [],
	);

	return data.map((b) => ({
		...b,
		average: avgMap.get(b.id) ?? 0,
	}));
};

export const fetchBranchesWithData = async () => {
	const { data: rawBranches, error } = await supabase
		.from("branches")
		.select("*, group_branches(group_id)")
		.order("name", { ascending: true });

	if (error) throw error;
	if (!rawBranches || rawBranches.length === 0) return [];

	const branchIds = rawBranches.map((b) => b.id);

	const [{ data: averages }, { data: trends }] = await Promise.all([
		supabase
			.from("moyenne_branches")
			.select("branch_id, moyenne_globale")
			.in("branch_id", branchIds),
		supabase
			.from("branche_tendances")
			.select("branch_id, tendance")
			.in("branch_id", branchIds),
	]);

	const avgMap = new Map(
		averages?.map((a) => [a.branch_id, Number(a.moyenne_globale)]) || [],
	);
	const trendMap = new Map(
		trends?.map((t) => [t.branch_id, Number(t.tendance)]) || [],
	);

	return rawBranches.map((b) => ({
		...b,
		average: avgMap.get(b.id) ?? 0,
		trend: trendMap.get(b.id) ?? 0,
	}));
};

export const getBranchDetails = async (branchName: string) => {
	const { data: branch } = await supabase
		.from("branches")
		.select("id, name, icon")
		.ilike("name", branchName)
		.maybeSingle();

	if (!branch) return null;

	const [avg, trend, { data: notesData }] = await Promise.all([
		getBranchAverage(branch.id),
		getBranchTrend(branch.id),
		supabase
			.from("notes")
			.select("*")
			.eq("branch_id", branch.id)
			.is("parent_id", null)
			.order("created_at", { ascending: false }),
	]);

	if (!notesData || notesData.length === 0) {
		return {
			branch: { ...branch, average: avg || 0, trend: trend || 0 },
			notes: [],
		};
	}

	const groupIds = notesData.filter((n) => n.is_group).map((n) => n.id);
	let seriesMap = new Map<string, number>();

	if (groupIds.length > 0) {
		const { data: seriesAverages } = await supabase
			.from("moyennes_series")
			.select("parent_id, moyenne_serie")
			.in("parent_id", groupIds);

		seriesMap = new Map(
			seriesAverages?.map((s) => [s.parent_id, Number(s.moyenne_serie)]) || [],
		);
	}

	const notesWithAverages = notesData.map((n) => ({
		...n,
		displayNote: n.is_group ? (seriesMap.get(n.id) ?? null) : n.value,
	}));

	return {
		branch: { ...branch, average: avg || 0, trend: trend || 0 },
		notes: notesWithAverages,
	};
};

export const getMonthlyAverages = async (
	userId?: string,
): Promise<{ name: string; avg: number }[]> => {
	let resolvedUserId = userId;

	if (!resolvedUserId) {
		const {
			data: { user },
		} = await supabase.auth.getUser();
		resolvedUserId = user?.id;
	}

	if (!resolvedUserId) return [];

	const { data: notes, error } = await supabase
		.from("notes")
		.select("value, created_at, is_group")
		.eq("user_id", resolvedUserId)
		.order("created_at", { ascending: true });

	if (error || !notes || notes.length === 0) return [];

	const monthsMapping = [
		"J",
		"F",
		"M",
		"A",
		"M",
		"J",
		"J",
		"A",
		"S",
		"O",
		"N",
		"D",
	];
	const grouped: { [key: number]: { sum: number; count: number } } = {};

	for (const note of notes) {
		if (note.is_group || note.value === null || note.value === undefined)
			continue;

		const date = new Date(note.created_at);
		const monthIndex = date.getMonth();

		if (!grouped[monthIndex]) {
			grouped[monthIndex] = { sum: 0, count: 0 };
		}
		grouped[monthIndex].sum += Number(note.value);
		grouped[monthIndex].count += 1;
	}

	return Object.keys(grouped).map((key) => {
		const monthIdx = parseInt(key);
		return {
			name: monthsMapping[monthIdx],
			avg: grouped[monthIdx].sum / grouped[monthIdx].count,
		};
	});
};

export const createCustomGroup = async (name: string, userId: string) => {
	const { data, error } = await supabase
		.from("custom_groups")
		.insert([{ name, user_id: userId }])
		.select()
		.single();
	if (error) throw error;
	return data;
};

export const linkBranchesToGroup = async (
	groupId: string,
	branchIds: string[],
) => {
	const inserts = branchIds.map((branchId) => ({
		group_id: groupId,
		branch_id: branchId,
	}));
	const { error } = await supabase.from("group_branches").insert(inserts);
	if (error) throw error;
	return true;
};

export const fetchCustomGroupsWithData = async (userId: string) => {
	const { data: groups, error: groupError } = await supabase
		.from("custom_groups")
		.select("*, group_branches(branch_id)")
		.eq("user_id", userId);

	if (groupError) throw groupError;
	if (!groups || groups.length === 0) return [];

	const allBranchIds = Array.from(
		new Set(
			groups.flatMap(
				(g: any) => g.group_branches?.map((l: any) => l.branch_id) || [],
			),
		),
	);

	let avgMap = new Map<string, number>();
	if (allBranchIds.length > 0) {
		const { data: averagesData } = await supabase
			.from("moyenne_branches")
			.select("branch_id, moyenne_globale")
			.in("branch_id", allBranchIds);

		avgMap = new Map(
			averagesData?.map((a) => [a.branch_id, Number(a.moyenne_globale)]) || [],
		);
	}

	return groups.map((group: any) => {
		const branchIds: string[] =
			group.group_branches?.map((l: any) => l.branch_id) || [];

		if (branchIds.length === 0) {
			return { ...group, branches: [], average: 0, total_points: 0 };
		}

		const validAverages = branchIds
			.map((id) => avgMap.get(id))
			.filter((val): val is number => typeof val === "number" && !isNaN(val) && val > 0);

		const totalPoints = validAverages.reduce((acc, val) => acc + val, 0);
		const average =
			validAverages.length > 0 ? totalPoints / validAverages.length : 0;

		return {
			...group,
			branches: branchIds.map((id) => ({ id })),
			total_points: totalPoints,
			average,
		};
	});
};