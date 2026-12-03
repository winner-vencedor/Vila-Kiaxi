import { z } from "zod"
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import { membershipDetailsResponseSchema } from "../../../lib/zod/membership-request/memberShipDetaisResponse.ts"
import type { GetRequestDetailsController } from "../../../controllers/dashboard/membership-request/getMembershipDetails-request.controller.ts"

type GetMembershipRequestDetailsRouteOptions={
    controller:Pick<GetRequestDetailsController,"getRequestDetails">
}

export const getMembershipRequestDetails:FastifyPluginAsyncZod<GetMembershipRequestDetailsRouteOptions> = async(server,{controller})=>{
    server.get("/admin/membership-request/details/:id",{
        preHandler:[server.authenticated,server.isAdmin],
        schema:{
            params:z.object({
                id:z.string()
            }),
            response:{
                200:membershipDetailsResponseSchema,
                404:z.object({
                    message:z.string()
                })
            }
        }
    },
    controller.getRequestDetails
)
}