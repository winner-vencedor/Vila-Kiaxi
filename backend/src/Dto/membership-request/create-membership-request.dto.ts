export interface CreateMembershipRequestDto {
  position: "GOALKEEPER" | "DEFENDER" | "MIDFIELDER" | "FORWARD",
  height: number,
  weight: number,
  preferredFoot: "LEFT" | "RIGHT" | "BOTH"
}