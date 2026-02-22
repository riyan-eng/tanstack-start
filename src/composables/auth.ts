import instance from "@/server/instance"
import privateInstance from "@/server/private-instance"
import { useMutation, useQuery } from "@tanstack/react-query"

export const useAuth = () => {
    const loginMutation = useMutation({
        mutationFn: async ({ email, password }: { email: string, password: string, remember_me: boolean }) => {
            const res = await instance.post("/auth/login", {
                email,
                password,
            })
            return res.data
        },
        onSuccess: (data, value) => {
            localStorage.clear()
            localStorage.setItem("access_token", data?.data?.access_token)
            value.remember_me ? localStorage.setItem("refresh_token", data?.data?.refresh_token) : null
        },
        onError: (error) => {
            console.log(error);
        }
    })

    const meQuery = useQuery({
        queryKey: ["auth", "me"],
        queryFn: async () => {
            const res = await privateInstance.get("/auth/me")            
            return res.data?.data // Sesuaikan dengan struktur response API kamu
        },
        // Hanya jalankan query jika ada token di localStorage
        enabled: typeof window !== 'undefined' && !!localStorage.getItem("access_token"), 
        retry: false, // Jangan retry berlebihan jika token memang tidak valid
    })

    return {
        login: loginMutation.mutateAsync,
        isLoadingLogin: loginMutation.isPending,

        me: meQuery.data,
        isLoadingMe: meQuery.isLoading,
        refetch: meQuery.refetch
    }
}