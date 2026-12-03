import {z} from "zod"

export const createMembershipRequestSchema = z.object({
  position: z.enum(["GOALKEEPER", "DEFENDER", "MIDFIELDER", "FORWARD"]),
  height: z.number().positive(),
  weight: z.number().positive(),
  preferredFoot: z.enum(["LEFT", "RIGHT", "BOTH"]),
})