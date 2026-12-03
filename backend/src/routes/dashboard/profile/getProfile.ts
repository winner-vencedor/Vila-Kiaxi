import type {FastifyPluginAsyncZod} from "fastify-type-provider-zod"
import type {ProfileController} from "../../../controllers/dashboard/profile/profile.controller.ts"
import {z} from "zod"

type ProfileRouteOption={
    controller:Pick<ProfileController,"getProfile">
}

export const GetProfile:FastifyPluginAsyncZod<ProfileRouteOption> =async(server,{controller})=>{
    server.get("/getProfile",{
        preHandler:server.authenticated
    },
    controller.getProfile
)
}