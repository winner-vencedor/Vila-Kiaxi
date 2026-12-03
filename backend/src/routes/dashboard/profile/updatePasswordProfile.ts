import type {FastifyPluginAsyncZod} from "fastify-type-provider-zod"
import type {UpdatePasswordController} from "../../../controllers/dashboard/profile/updatePassword.controller.ts"
import {z} from "zod"

type UpdatePasswordRouteOption={
    controller:Pick<UpdatePasswordController,"updatePasswordProfile">
}

export const UpdatePassword:FastifyPluginAsyncZod<UpdatePasswordRouteOption> = async(server,{controller})=>{
    server.put("/password-security",{
        preHandler:server.authenticated,
        schema:{
            body:z.object({
                password:z.string(),
                newPassword:z.string()
                .min(8,"A nova senha deve ter pelo menos 8 caracteres")
                .regex(/[!@#$%^&*(),.?":{}|<>]/,{
                    message:"A nova senha deve conter um caractere especial"
                })
            })
        }
    },
    controller.updatePasswordProfile
    )
}
