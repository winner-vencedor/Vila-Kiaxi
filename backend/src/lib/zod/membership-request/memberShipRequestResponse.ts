import {z} from "zod"

export const membershipRequestResponseSchema=z.object({
    id:z.string().uuid(),
    status:z.enum(["PENDING","APPROVED","REJECT"]),
    requestedAt:z.string().transform((value)=>new Date(value)),
    reviewedAt:z.string().nullable().transform((value)=>value ? new Date(value) : null)
})