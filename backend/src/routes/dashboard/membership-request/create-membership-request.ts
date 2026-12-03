import type {FastifyPluginAsyncZod} from "fastify-type-provider-zod"
import type {CreateMembershipRequestController} from "../../../controllers/dashboard/membership-request/createMembership-request.controller.ts"
import {createMembershipRequestSchema} from "../../../lib/zod/membership-request/createMembershipRequest.ts"
import {membershipDetailsResponseSchema} from "../../../lib/zod/membership-request/memberShipDetaisResponse.ts"
import {z} from "zod"

type CreateMembershipRequestRouteOptions={
    controller:Pick<CreateMembershipRequestController,"createMembershipRequest">
}

export const createMembershipRequest:FastifyPluginAsyncZod<CreateMembershipRequestRouteOptions>=async (server,{controller})=>{
    server.post(
        "/membership-request",
        {
            preHandler:server.authenticated,
            schema:{
                body:createMembershipRequestSchema,
                response:{
                    201:membershipDetailsResponseSchema,
                    409:z.object({
                        message:z.string()
                    })
                }
            }
        } ,
        controller.createMembershipRequest)

    }