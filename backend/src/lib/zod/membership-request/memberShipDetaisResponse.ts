import {z} from "zod"

export const membershipDetailsResponseSchema=z.object({
    id:z.string().uuid(),
    status:z.enum(["PENDING","APPROVED","REJECT"]),
    requestedAt:z.string().transform((value)=>new Date(value)),
    reviewedAt:z.string().nullable().transform((value)=>value ? new Date(value) : null),
    application:z.object({
        userId:z.string().uuid(),
        name:z.string().trim().nonempty("O nome é obrigatório"),
        email:z.string().email("O email deve ser válido"),
        phone:z.string().trim().nonempty("O telefone é obrigatório")
    }),
    playerDetails:z.object({
        position:z.enum(["GOALKEEPER","DEFENDER","MIDFIELDER","FORWARD"]),
        height:z.number().positive("A altura deve ser um número positivo"),
        weight:z.number().positive("O peso deve ser um número positivo"),
        preferredFoot:z.enum(["LEFT","RIGHT","BOTH"])
    })
})