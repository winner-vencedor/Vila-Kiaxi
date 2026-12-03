import { MembershipRequestRepository } from "./ports/membership-request.repository.ts";


export class GetAllMembershipRequestService{
    private readonly membershipRequestRepository:MembershipRequestRepository
    constructor(membershipRequestRepository:MembershipRequestRepository){
        this.membershipRequestRepository=membershipRequestRepository
    }

    async getAllMembershipRequest(){
        const result = await this.membershipRequestRepository.findAllPending()
        return result
    }
}