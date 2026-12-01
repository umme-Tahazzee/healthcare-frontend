import applyDoctor from "@/api/doctor.api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { authKeys } from "./auth.hooks"
import { userVerifyEmail } from "@/api"

export function useApplyAsDoctor() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: applyDoctor,
        onSuccess: () => 
           queryClient.invalidateQueries({ queryKey: authKeys.me() }),
    })
}

export function useVerifyDoctorAccount() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: userVerifyEmail,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.me() }),
    })
}