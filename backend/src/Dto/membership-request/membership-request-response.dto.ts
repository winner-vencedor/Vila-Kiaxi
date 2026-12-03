export interface MembershipRequestResponseDto {
    id: string;
    status: "PENDING" | "APPROVED" | "REJECT";
    requestedAt: string;
    reviewedAt: string | null;
}