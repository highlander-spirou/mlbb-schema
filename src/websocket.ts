import z from "zod"

// REFACTOR: decide the naming, có "Event" hay ko

export const banTurnEvent = z.object({
    key: z.literal("banTurn"),
    value: z.int()
})

export const banList = z.object({
    key: z.literal("banList"),
    value: z.tuple([z.array(z.int()), z.array(z.int())])
})

export const gameChangeEvent = z.object({
    eventType: z.literal("game_change"),
    data: z.discriminatedUnion("key", [
        banTurnEvent,
        banList
    ])
})

export const serverSendSchema = z.discriminatedUnion("eventType", [
    gameChangeEvent
])

export type TBanTurnEvent = z.infer<typeof banTurnEvent>
export type TBanList = z.infer<typeof banList>
export type TGameChangeEvent = z.infer<typeof gameChangeEvent>
export type TServerSendSchema = z.infer<typeof serverSendSchema>