import z from "zod"
import { reconcileSchema, panelsReconcileSchema, lastBanPickSchema, sideSwapSchema } from "./api.js"

// REFACTOR: decide the naming, có "Event" hay ko

export const banTurnEvent = z.object({
    key: z.literal("banTurn"),
    value: z.int()
})

export const banList = z.object({
    key: z.literal("banList"),
    value: z.tuple([z.array(z.int()), z.array(z.int())])
})

export const pickTurn = z.object({
    key: z.literal("pickTurn"),
    value: z.int(),
})

export const pickByOrder = z.object({
    key: z.literal("pickByOrder"),
    value: z.tuple([z.array(z.int()), z.array(z.int())]),
})

// Draft turns are one-based; slot indexes are zero-based within each camp.
export const pickOrder = [
    { campId: 0, slots: [0] },
    { campId: 1, slots: [0, 1] },
    { campId: 0, slots: [1, 2] },
    { campId: 1, slots: [2] },
    { campId: 1, slots: [3] },
    { campId: 0, slots: [3, 4] },
    { campId: 1, slots: [4] },
] as const

export const pickChange = z.object({
    name: z.string(),
    pick: z.int(),
    campId: z.union([z.literal(0), z.literal(1)]).optional(),
})

export const pickChangeEvent = z.object({
    eventType: z.literal("pick_change"),
    data: z.array(pickChange),
})


export const playerValueSchemas = {
    level: z.int().default(0),
    dmgTaken: z.int(),
    dmgDealt: z.int(),
    heal: z.int(),
    towerDmg: z.int(),
    reviveCooldown: z.int(),
    ultCooldown: z.int(),
    spellCooldown: z.int(),
    isDead: z.boolean(),
    kills: z.int(),
    deaths: z.int(),
    assists: z.int(),
    items: z.array(z.int()),
    gold: z.int(),
    goldMap: z.record(z.string(), z.number()),
    cc: z.int(),
    maxHp: z.int(),
    hp: z.int(),
    maxMp: z.int(),
    mp: z.int(),
}

export type TPlayerData = {
    [K in keyof typeof playerValueSchemas]: z.infer<(typeof playerValueSchemas)[K]>
}

function playerField<K extends keyof TPlayerData>(key: K) {
    return z.object({ playerName: z.string(), key: z.literal(key), value: playerValueSchemas[key] })
}

export const playerChangeSchema = z.discriminatedUnion("key", [
    playerField("level"),
    playerField("dmgTaken"),
    playerField("dmgDealt"),
    playerField("heal"),
    playerField("towerDmg"),
    playerField("reviveCooldown"),
    playerField("ultCooldown"),
    playerField("spellCooldown"),
    playerField("isDead"),
    playerField("kills"),
    playerField("deaths"),
    playerField("assists"),
    playerField("items"),
    playerField("gold"),
    playerField("goldMap"),
    playerField("cc"),
    playerField("maxHp"),
    playerField("hp"),
    playerField("maxMp"),
    playerField("mp"),
])

export const campChangeSchema = z.object({
    campId: z.union([z.literal(0), z.literal(1)]),
    gameTime: z.number(),
    key: z.string(),
    value: z.int(),
})

export const campChangeEvent = z.object({
    eventType: z.literal("camp_change"),
    data: z.array(campChangeSchema),
})

export const objectiveMilestoneSchema = z.object({
    kind: z.enum(["tower", "lord", "tortoise"]),
    campId: z.union([z.literal(0), z.literal(1)]),
    gameTime: z.number(), // Seconds on the game clock
})

export const objectiveMilestoneEvent = z.object({
    eventType: z.literal("objective_milestones"),
    data: z.array(objectiveMilestoneSchema),
})

export const playerChangeEvent = z.object({
    eventType: z.literal("player_change"),
    data: z.array(playerChangeSchema),
})

export const gameChangeEvent = z.object({
    eventType: z.literal("game_change"),
    data: z.discriminatedUnion("key", [
        banTurnEvent,
        banList,
        pickTurn,
        pickByOrder,
        z.object({ key: z.literal("mvp"), value: z.string() }),
    ])
})

export const matchCreatedEvent = z.object({
    eventType: z.literal("match_created"),
    data: z.object({ players: z.array(z.object({ name: z.string(), role: z.string() })) }),
})

export const gameSyncSchema = z.object({
    gameTime: z.number(),
    mapType: z.number(),
    state: z.enum(["ban", "pick", "adjust", "loading", "play", "end"]),
})

export const playerOneTimeDataSchema = z.object({
    spell: z.number(),
    runes: z.object({ main: z.number(), first: z.number(), second: z.number(), third: z.number() }),
})

export const damageBoardEvent = z.discriminatedUnion("active", [
    z.object({
        eventType: z.literal("damage_board"),
        active: z.literal(true),
        gameTime: z.number(),
        startingDamage: z.record(z.string(), z.int()),
    }),
    z.object({
        eventType: z.literal("damage_board"),
        active: z.literal(false),
    }),
])

export const serverSendSchema = z.discriminatedUnion("eventType", [
    z.object({ eventType: z.literal("last_ban_pick"), data: lastBanPickSchema }),
    z.object({ eventType: z.literal("side_swap"), data: sideSwapSchema }),
    z.object({ eventType: z.literal("bottom_layout"), data: reconcileSchema }),
    z.object({ eventType: z.literal("panels"), data: panelsReconcileSchema }),
    gameChangeEvent,
    campChangeEvent,
    objectiveMilestoneEvent,
    playerChangeEvent,
    matchCreatedEvent,
    matchCreatedEvent.extend({ eventType: z.literal("player_roster") }),
    z.object({ eventType: z.literal("game_sync"), data: gameSyncSchema }),
    z.object({ eventType: z.literal("game_clock"), data: gameSyncSchema.omit({ mapType: true }) }),
    z.object({ eventType: z.literal("player_one_time"), data: z.record(z.string(), playerOneTimeDataSchema) }),
    damageBoardEvent,
    pickChangeEvent,
])

export type TBanTurnEvent = z.infer<typeof banTurnEvent>
export type TBanList = z.infer<typeof banList>
export type TGameChangeEvent = z.infer<typeof gameChangeEvent>
export type TCampChange = z.infer<typeof campChangeSchema>
export type TPlayerChange = z.infer<typeof playerChangeSchema>
export type TCampChangeEvent = z.infer<typeof campChangeEvent>
export type TObjectiveMilestone = z.infer<typeof objectiveMilestoneSchema>
export type TPlayerChangeEvent = z.infer<typeof playerChangeEvent>
export type TMatchCreatedEvent = z.infer<typeof matchCreatedEvent>
export type TDamageBoardEvent = z.infer<typeof damageBoardEvent>
export type TPickChange = z.infer<typeof pickChange>
export type TPickChangeEvent = z.infer<typeof pickChangeEvent>
export type TServerSendSchema = z.infer<typeof serverSendSchema>
export type TGameSync = z.infer<typeof gameSyncSchema>
export type TPlayerOneTimeData = z.infer<typeof playerOneTimeDataSchema>
