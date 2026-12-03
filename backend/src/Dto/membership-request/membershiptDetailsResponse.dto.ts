export interface MembershipDetaisResponseDto {
    id:string,
    status:"PENDING" | "APPROVED" | "REJECT",
    requestedAt:string,
    reviewedAt:string | null,

    application:{
        userId:string,
        name:string,
        email:string,
        phone:string
    }

    playerDetails:{
        position:"GOALKEEPER" | "DEFENDER" | "MIDFIELDER" | "FORWARD",
        height:number,
        weight:number,
        preferredFoot:"LEFT" | "RIGHT" | "BOTH"
    }
}