import z from "zod";

export const CreateMatchSchema = z.object({
    battleid: z.string().nullable()
})

export const championAspectSchema = z.enum(["square", "round", "portrait", "landscape"])
export const championAvatarRequestSchema = z.object({
    id: z.int(),
    aspect: championAspectSchema,
})
export const itemImageRequestSchema = z.int()
export type ChampionAvatarRequest = z.infer<typeof championAvatarRequestSchema>
export type ItemImageRequest = z.infer<typeof itemImageRequestSchema>

const draftSidesSchema = z.tuple([z.array(z.int()), z.array(z.int())])
const rankedChampionSchema = z.object({ id: z.int(), name: z.string(), count: z.int() })
export const lastBanPickSchema = z.object({
    lastBans: draftSidesSchema,
    lastPicks: draftSidesSchema,
    mostBans: z.array(rankedChampionSchema).max(10),
    mostPicks: z.array(rankedChampionSchema).max(10),
})
export const sideSwapSchema = z.object({ isSwap: z.boolean() })
export const lastDraftStateSchema = sideSwapSchema.extend({ lastBanPick: lastBanPickSchema.nullable() })
export type LastBanPick = z.infer<typeof lastBanPickSchema>
export type LastDraftState = z.infer<typeof lastDraftStateSchema>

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
export const panelPositionSchema = z.enum(["center-right", "center-bottom", "left-bottom", "right-top"])
export const panelSchema = z.object({ id: z.string(), name: z.string(), position: panelPositionSchema, layoutId: z.string().nullable(), visible: z.boolean(), enterAnimation: z.string(), exitAnimation: z.string() })
export const panelsSchema = z.array(panelSchema)
export const panelsReconcileSchema = z.object({ panels: panelsSchema })
export type Panel = z.infer<typeof panelSchema>
export type PanelPosition = z.infer<typeof panelPositionSchema>
