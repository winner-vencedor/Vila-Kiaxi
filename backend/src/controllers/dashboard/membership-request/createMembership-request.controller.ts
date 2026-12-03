import { FastifyReply, FastifyRequest } from "fastify"
import { CreateMembershipRequestDto } from "../../../Dto/membership-request/create-membership-request.dto.ts"
import type { CreateMembershipRequestService } from "../../../services/dashboard/membership-request/Create-membership-request.service.ts"

export class CreateMembershipRequestController{
    private readonly createMembershipRequestService:CreateMembershipRequestService
    constructor(createMembershipRequestService:CreateMembershipRequestService){
        this.createMembershipRequestService=createMembershipRequestService
    }

    createMembershipRequest= async (request:FastifyRequest<{Body: CreateMembershipRequestDto}>,reply:FastifyReply)=>{
        await this.createMembershipRequestService.createMembershipRequest(request.user.sub,request.body)

        return reply.status(201).send({message:"Solicitação de associação criada com sucesso."})
}
}