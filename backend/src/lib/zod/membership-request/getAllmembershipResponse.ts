import {z} from "zod"

export const membershipRequestListItemSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  status: z.enum(["PENDING", "APPROVED", "REJECT"]),
  requestedAt: z.date(),
  reviewedAt: z.date().nullable(),
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  position: z.enum(["GOALKEEPER", "DEFENDER", "MIDFIELDER", "FORWARD"]),
  height: z.number(),
  weight: z.number(),
  preferredFoot: z.enum(["LEFT", "RIGHT", "BOTH"]),
});

export const membershipRequestListResponseSchema =
  z.array(membershipRequestListItemSchema);