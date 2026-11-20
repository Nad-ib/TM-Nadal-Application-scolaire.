import useSWR from "swr";
import { supabase } from "@/Backend/lib/supabase";
import { useAuth } from "@/context/AuthContext";

export function useProfile() {
    const { user } = useAuth();

    const { data } = useSWR(
        user ? ["profile", user.id] : null,
        async () => {
            const { data } = await supabase
                .from("profiles")
                .select("full_name, avatar_url")
                .eq("id", user!.id)
                .maybeSingle();

            return data;
        },
        {
            revalidateOnFocus: false,
            dedupingInterval: 60000,
        }
    );

    return {
        name: data?.full_name || "Utilisateur",
        avatarUrl: data?.avatar_url || "/buisnessman.svg",
    };
}