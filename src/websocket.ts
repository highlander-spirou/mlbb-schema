import z from "zod"

export const banTurnEvent = z.object({
    key: z.literal("banTurn"),
    value: z.number().int()
})

export const gameChangeEvent = z.object({
    eventType: z.literal("game_change"),
    data: z.discriminatedUnion("key", [
        banTurnEvent
    ])
})

export const serverSendSchema = z.discriminatedUnion("eventType", [
    gameChangeEvent
])