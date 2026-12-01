import apiClient from "@/lib/apiClient";
import { VerifyemailPayload } from "@/types";
import { DoctorApplicationPayload } from "@/types/doctor.type";

export default function applyDoctor(payload:DoctorApplicationPayload ) {
    const formData = new FormData()

    formData.append("data", JSON.stringify(payload.data))
    formData.append("resume", payload.resume)
    for(const file of payload.additionalFiles){
         formData.append("additionalFiles", file)
    }

    return apiClient('/doctor/apply-as-doctor',{
          method: "POST", body : formData
    })
}


export function verifyDoctorAccount(payload:VerifyemailPayload ){
    return apiClient("/doctor/apply-as-doctor/verify-email",{
         method : "POST", body: payload
    })
}