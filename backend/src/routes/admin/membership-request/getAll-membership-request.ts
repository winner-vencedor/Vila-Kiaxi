import type {FastifyPluginAsyncZod} from "fastify-type-provider-zod"
import type {GetAllMembershipRequestController} from "../../../controllers/dashboard/membership-request/getAllMembership-request.controller.ts"
import {membershipRequestListResponseSchema} from "../../../lib/zod/membership-request/getAllmembershipResponse.ts"

type GetAllMembershipRequestRouteOptions={
    controller:Pick<GetAllMembershipRequestController,"getAllMembershipRequest">
}

export const getAllMembershipRequest:FastifyPluginAsyncZod<GetAllMembershipRequestRouteOptions> = async (server,{controller})=>{
    server.get("/admin/membership-request/all",{
        preHandler:[server.authenticated,server.isAdmin],
        schema:{
            response:{
                200:membershipRequestListResponseSchema
            }
        }
    },
controller.getAllMembershipRequest)
}
