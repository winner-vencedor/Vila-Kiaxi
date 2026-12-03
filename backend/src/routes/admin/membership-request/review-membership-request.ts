import {z} from "zod"
import type {FastifyPluginAsyncZod} from "fastify-type-provider-zod"
import type {ReviewMembershipRequestController} from "../../../controllers/dashboard/membership-request/reviewMembership-request.controller.ts"
import  {reviewMembershipRequestSchema} from "../../../lib/zod/membership-request/reviewMemberShipRequest.ts"
import  {membershipDetailsResponseSchema} from "../../../lib/zod/membership-request/memberShipDetaisResponse.ts"

type ReviewMembershipRequestRouteOptions={
    controller:Pick<ReviewMembershipRequestController,"reviewMembershipRequest">
}

export const reviewMembershiRequest:FastifyPluginAsyncZod<ReviewMembershipRequestRouteOptions> = async (server,{controller})=>{
    server.patch("/admin/membership-request/:id/review",{
        preHandler:[server.authenticated,server.isAdmin],
        schema:{
            params:z.object({
                id:z.string()
            }),
            body:reviewMembershipRequestSchema,
            response:{
                200:membershipDetailsResponseSchema,
                409:z.object({
                    message:z.string()
                })
            }
        }
    },
    controller.reviewMembershipRequest
)
}