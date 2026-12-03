import type {FastifyPluginAsyncZod} from "fastify-type-provider-zod"
import type {GetMembershipRequestStatusController} from "../../../controllers/dashboard/membership-request/getMembershipStatus-request.controller.ts"
import {membershipDetailsResponseSchema} from "../../../lib/zod/membership-request/memberShipDetaisResponse.ts"

type GetMembershipRequestStatusRouteOptions={
    controller:Pick<GetMembershipRequestStatusController,"getMembershipRequestStatus">
}

export const getMembershipRequestStatus:FastifyPluginAsyncZod<GetMembershipRequestStatusRouteOptions> = async (server,{controller})=>{
    server.get(
        "/membership-request/status",{
            preHandler:server.authenticated,
            schema:{
                response:{
                    200:membershipDetailsResponseSchema.nullable()
                }
            }
        },
    
        controller.getMembershipRequestStatus
    )}
    
