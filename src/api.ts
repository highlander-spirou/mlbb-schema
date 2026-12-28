import z from "zod";

export const CreateMatchSchema = z.object({
    battleid: z.string().nullable()
})

export const bottomLayoutSchema = z.object({
    id: z.string(),
    name: z.string(),
})
export const bottomLayoutsSchema = z.array(bottomLayoutSchema)
export const bottomLayoutControlSchema = z.object({
    visible: z.boolean(),
    layoutId: z.string().nullable(),
})
export const reconcileSchema = z.object({
    bottomLayouts: bottomLayoutsSchema,
    bottomLayoutControl: bottomLayoutControlSchema,
})
export type ReconcileState = z.infer<typeof reconcileSchema>
export type BottomLayout = z.infer<typeof bottomLayoutSchema>
export type BottomLayoutControl = z.infer<typeof bottomLayoutControlSchema>
