import z from "zod";

export const CreateMatchSchema = z.object({
    battleid: z.string().nonempty().nullable()
})