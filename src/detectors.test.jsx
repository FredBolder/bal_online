import { beforeEach, describe, it, expect } from "vitest";
import { moveLeft, zeroArray } from "./balUtils.js";
import { initGameInfo, initGameVars } from "./gameInfo.js";
import { checkPistonsTriggers } from "./pistons.js";
import { copy2dArray } from "./utils.js";

describe("Pistons", () => {
    let defaultGameInfo;
    let defaultGameVars;

    beforeEach(() => {
        defaultGameInfo = {};
        initGameInfo(defaultGameInfo);
        defaultGameVars = {};
        initGameVars(defaultGameVars);
    });

    const defaultPistonGroupsActivated = [];
    for (let i = 0; i < 32; i++) {
        defaultPistonGroupsActivated.push(false);
    }

    const backData = zeroArray(20, 20); // bigger array, so it can be used for all

    it("detectors 1", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                { x: 2, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "setting", value: "$message: Hello, this is a test!", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0 },
                { x: 4, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group", value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 2, group2: 0, randomChance: 0, previousRandom: 0 }
            ],
            pistons: [{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 0, 5, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 5, 0, 0, 0, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 5, 164, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 5, 0, 0, 0, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameVars.message).toBe("Hello, this is a test!");
        expect(gameInfo.pistons).toEqual([{ x: 7, y: 1, activated: true, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }]);
    });

    it("detectors 2", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 1, y: 4 },
            greenBalls: 1,
            detectors: [
                { x: 2, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "setting", value: "$message: Hello, this is a test!", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0 },
                { x: 4, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group", value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 2, group2: 0, randomChance: 0, previousRandom: 0 }
            ],
            pistons: [{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 1 }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 0, 5, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 83, 0, 5, 0, 0, 0, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 0, 5, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 83, 0, 5, 0, 0, 0, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameVars.message).toBe("Hello, this is a test!");
        expect(gameInfo.pistons).toEqual([{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 1 }]);
    });

    it("detectors 3", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 1, y: 4 },
            greenBalls: 1,
            detectors: [
                { x: 2, y: 4, mode: "all", oneTime: false, oneCommand: false, activeSides: ["right"], range: 1, target: "setting", value: "$message: Hello, this is a test!", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0 },
                { x: 4, y: 4, mode: "all", oneTime: false, oneCommand: false, activeSides: ["right"], range: 1, target: "group", value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 2, group2: 0, randomChance: 0, previousRandom: 0 }
            ],
            pistons: [{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 0, 5, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 255, 0, 255, 4, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 5, 164, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 255, 0, 255, 4, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameVars.message).toBe("");
        expect(gameInfo.pistons).toEqual([{ x: 7, y: 1, activated: true, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }]);
    });

    it("detectors 4", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 3, y: 4 },
            greenBalls: 1,
            detectors: [
                { x: 2, y: 4, mode: "all", oneTime: false, oneCommand: false, activeSides: ["right"], range: 1, target: "setting", value: "$message: Καλημέρα!", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0 },
                { x: 4, y: 4, mode: "all", oneTime: false, oneCommand: false, activeSides: ["left"], range: 1, target: "group", value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 2, group2: 0, randomChance: 0, previousRandom: 0 }
            ],
            pistons: [{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 0, 5, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 255, 2, 255, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 0, 0, 0, 5, 164, 163, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 255, 2, 255, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameVars.message).toBe("Καλημέρα!");
        expect(gameInfo.pistons).toEqual([{ x: 7, y: 1, activated: true, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }]);
    });

    it("detectors 5", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 1, y: 4 },
            greenBalls: 1,
            detectors: [
                { x: 2, y: 1, mode: "purpleball", oneTime: false, oneCommand: false, activeSides: ["bottom"], range: 1, target: "group", value: "", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 3 },
                { x: 2, y: 5, mode: "lightblueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "setting", value: "$message: Hello, this is a test!", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0 },
                { x: 4, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group", value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 2, group2: 0, randomChance: 0, previousRandom: 0 }
            ],
            pistons: [{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }],
            pushers: [{ x: 7, y: 4, direction: "left", mode: "onestep", keepMoving: false, movable: true, group: 3 }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 255, 0, 0, 0, 5, 163, 1],
            [1, 0, 5, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 4, 0, 5, 0, 0, 209, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 255, 0, 0, 5, 164, 163, 1],
            [1, 0, 5, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 4, 0, 5, 0, 0, 209, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameVars.message).toBe("");
        expect(gameInfo.pistons).toEqual([{ x: 7, y: 1, activated: true, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }]);
        expect(gameInfo.pushers).toEqual([{ x: 7, y: 4, direction: "left", mode: "onestep", keepMoving: false, movable: true, group: 3 }]);
    });

    it("detectors 6", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 1, y: 4 },
            greenBalls: 1,
            detectors: [
                { x: 2, y: 1, mode: "purpleball", oneTime: false, oneCommand: false, activeSides: ["bottom"], range: 1, target: "group", value: "", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 3 },
                { x: 2, y: 5, mode: "lightblueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "setting", value: "$message: Hello, this is a test!", display: "stone", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0 },
                { x: 4, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group", value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 2, group2: 0, randomChance: 0, previousRandom: 0 }
            ],
            pistons: [{ x: 7, y: 1, activated: false, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }],
            pushers: [{ x: 7, y: 4, direction: "left", mode: "onestep", keepMoving: false, movable: true, group: 3 }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 255, 0, 0, 0, 5, 163, 1],
            [1, 0, 28, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 5, 0, 5, 0, 0, 209, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 3, 255, 0, 0, 5, 164, 163, 1],
            [1, 0, 28, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 2, 5, 0, 5, 0, 209, 0, 1],
            [1, 1, 255, 1, 255, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameVars.message).toBe("Hello, this is a test!");
        expect(gameInfo.pistons).toEqual([{ x: 7, y: 1, activated: true, sticky: false, inverted: false, direction: "left", mode: "momentary", group: 2 }]);
        expect(gameInfo.pushers).toEqual([{ x: 6, y: 4, direction: "left", mode: "onestep", keepMoving: false, movable: true, group: 3 }]);
    });

    it("detectors 7", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "move, smallgreenball, rel, 2, -2, right", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 3, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "move, smallgreenball, rel, 2, -2, right", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 8", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, spikeup, abs, 3, 4", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 174, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, spikeup, abs, 3, 4", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 9", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "delete, spike, rel, 1, -1", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 174, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "delete, spike, rel, 1, -1", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 10", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 2 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 3, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "delete, stone, rel, 1, 0 | delete, stone, rel, 1, 1", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 0, 1, 1, 1, 1, 1],
            [1, 1, 1, 0, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 3, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "delete, stone, rel, 1, 0 | delete, stone, rel, 1, 1", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 11", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, pistonright, abs, 1, 1 | $group: 1, 1, 2", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 4, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 0, 0, 1, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 165, 4, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 0, 0, 1, 0, 0, 1],
            [1, 0, 0, 0, 0, 3, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, pistonright, abs, 1, 1 | $group: 1, 1, 2", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
        expect(gameInfo.pistons).toEqual([
            {
                x: 1, y: 1, activated: false, sticky: false, inverted: false, direction: "right",
                mode: "toggle", group: 2
            }
        ]);
    });

    it("detectors 12", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 3 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 4, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, stone, rel, 1, -1, 2, -3", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 5, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 5, 1, 0, 0, 1, 1],
            [1, 0, 0, 1, 1, 0, 0, 3, 1],
            [1, 0, 2, 1, 1, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 4, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, stone, rel, 1, -1, 2, -3", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 13", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 1 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 2, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "delete, stone, rel, 1, 0, 2, 2", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 2, 0, 0, 0, 0, 3, 1],
            [1, 1, 255, 1, 1, 1, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 2, 0, 0, 0, 0, 3, 1],
            [1, 1, 255, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 0, 0, 1, 1, 1, 1],
            [1, 1, 1, 0, 0, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 2, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "delete, stone, rel, 1, 0, 2, 2", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 14", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 3 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 4, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, yellowkey, rel, 1, -2", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 29, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 4, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, yellowkey, rel, 1, -2", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
        expect(gameInfo.keys).toEqual([{ x: 3, y: 2, color: "yellow" }]);
    });

    it("detectors 15", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, trianglestonebottomright, rellist, 1, -1, 2, -2, 3, -3", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 16, 0, 1, 1],
            [1, 0, 0, 0, 16, 0, 0, 3, 1],
            [1, 0, 2, 16, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, trianglestonebottomright, rellist, 1, -1, 2, -2, 3, -3", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 16", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, SmallGreenBall, rel, 1, -2 | create, SmallYellowBall, rel, 2, -2", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 3, 196, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, SmallGreenBall, rel, 1, -2 | create, SmallYellowBall, rel, 2, -2", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
        expect(gameInfo.greenBalls).toBe(2);
    });

    it("detectors 17", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "changedirection, spikes, rellist, 1, 0, 3, 0, 2, 0", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 175, 175, 175, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 174, 174, 174, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "changedirection, spikes, rellist, 1, 0, 3, 0, 2, 0", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 18", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 4, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "changedirection, elevators, rel, 0, -1", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: true, condition: "generalName=Elevator", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
            horizontalElevators: [{ x: 4, y: 4, right: false, hasBlueBall: false }],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 7, 0, 0, 0, 1],
            [1, 1, 1, 1, 255, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 2, 0, 107, 0, 0, 0, 1],
            [1, 1, 1, 1, 255, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 4, y: 5, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "changedirection, elevators, rel, 0, -1", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: true, condition: "generalName=Elevator", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
        expect(gameInfo.horizontalElevators).toEqual([{ x: 4, y: 4, right: true, hasBlueBall: false }]);
    });

    it("detectors 19", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "create, purpleball, rel, 1, -1", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "name (abs, 7, 4) = White ball & name (abs, 7, 1) = Purple ball", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 28, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 4, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 28, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 28, 0, 0, 0, 4, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "create, purpleball, rel, 1, -1", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: false, condition: "name (abs, 7, 4) = White ball & name (abs, 7, 1) = Purple ball", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
    });

    it("detectors 20", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 6, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 5, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "inc, userInt1", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                },
                {
                    x: 0, y: 6, mode: "event", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                    value: "", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "MovedLeftByPlayer", text: "", group: 3, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
            pushers: [
                { x: 1, y: 1, direction: "right", mode: "onestep", keepMoving: false, movable: false, group: 3 },
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated], userInt1: 5 };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 209, 4, 0, 0, 0, 0, 1, 1],
            [1, 1, 1, 1, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 0, 0, 0, 0, 2, 0, 1],
            [1, 1, 1, 1, 1, 255, 1, 1, 1],
            [255, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 209, 4, 0, 0, 0, 1, 1],
            [1, 1, 1, 1, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 3, 1],
            [1, 0, 0, 0, 0, 2, 0, 0, 1],
            [1, 1, 1, 1, 1, 255, 1, 1, 1],
            [255, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        let info = moveLeft(backData, input, gameInfo, gameVars);
        expect(info).toEqual({ action: "", eating: false, freezeTime: -1, player: true, sound: "" });
        info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "event_movedleftbyplayer");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.detectors).toEqual([
            {
                x: 5, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "inc, userInt1", display: "stone", activated: false,
                activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            },
            {
                x: 0, y: 6, mode: "event", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                value: "", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: false, condition: "", event: "MovedLeftByPlayer", text: "", group: 3, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
        info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "event_reset");
        info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "");
        expect(gameInfo.detectors).toEqual([
            {
                x: 5, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                value: "inc, userInt1", display: "stone", activated: true,
                activatedCount: 1, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
            },
            {
                x: 0, y: 6, mode: "event", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                value: "", display: "stone", activated: false,
                activatedCount: 1, sequence: false, movable: false, condition: "", event: "MovedLeftByPlayer", text: "", group: 3, group2: 0, randomChance: 0, previousRandom: 0
            }
        ]);
        expect(gameVars.userInt1).toBe(6);
        expect(gameVars.userInt2).toBe(0);
        expect(gameVars.userInt3).toBe(0);
        expect(gameVars.userInt4).toBe(0);
    });

    it("detectors 21", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "addcolumns, 3, yes", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
    });

    it("detectors 22", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "addcolumns, 2", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
            [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],
            [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],
            [1, 3, 0, 0, 0, 0, 0, 0, 1, 0, 0],
            [1, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0],
            [1, 1, 255, 1, 1, 1, 1, 1, 1, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
    });

    it("detectors 23", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "addrows, 2, yes", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
    });

    it("detectors 24", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "addrows, 3", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
    });

    it("detectors 25", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            flamethrowers: [
                { x: 5, y: 1, mode: "group", active: false, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 5 },
                { x: 6, y: 1, mode: "group", active: false, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 6 }
            ],
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                    value: "", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 5, group2: 6, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 257, 257, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.flamethrowers).toEqual([
            { x: 5, y: 1, mode: "group", active: true, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 5 },
            { x: 6, y: 1, mode: "group", active: true, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 6 }
        ]);
    });

    it("detectors 26", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            flamethrowers: [
                { x: 5, y: 1, mode: "group", active: false, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 5 },
                { x: 6, y: 1, mode: "group", active: false, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 6 }
            ],
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                    value: "", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 5, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 257, 257, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
       const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(info).toEqual({ updated: true, explosion: false });
        expect(gameInfo.flamethrowers).toEqual([
            { x: 5, y: 1, mode: "group", active: true, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 5 },
            { x: 6, y: 1, mode: "group", active: false, gameTicks: 0, elapsed: 0, direction: "right", range: 2, display: "default", movable: false, group: 6 }
        ]);
    });

    it("detectors 27", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            pushers: [
                { x: 5, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 1 },
                { x: 6, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 2 }
            ],
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                    value: "", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 2, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 209, 209, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 209, 209, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(info).toEqual({ updated: true, explosion: false });
        expect(input).toEqual(expectedOutput);
        expect(gameInfo.pushers).toEqual([
            { x: 5, y: 2, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 1 },
            { x: 6, y: 2, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 2 }
        ]);
    });

    it("detectors 28", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            pushers: [
                { x: 5, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 1 },
                { x: 6, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 2 }
            ],
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "rotategroupright",
                    value: "", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 2, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 209, 209, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = copy2dArray(input);

        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(info).toEqual({ updated: true, explosion: false });
        expect(input).toEqual(expectedOutput);
        expect(gameInfo.pushers).toEqual([
            { x: 5, y: 1, direction: "left", mode: "onestep", keepMoving: false, movable: false, group: 1 },
            { x: 6, y: 1, direction: "left", mode: "onestep", keepMoving: false, movable: false, group: 2 }
        ]);
    });

    it("detectors 29", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            pushers: [
                { x: 5, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 1 },
                { x: 6, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 2 }
            ],
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "rotategroupright",
                    value: "", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 2, randomChance: 100, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 209, 209, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = copy2dArray(input);

        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(info).toEqual({ updated: true, explosion: false });
        expect(input).toEqual(expectedOutput);
        expect(gameInfo.pushers).toEqual([
            { x: 5, y: 1, direction: "down", mode: "onestep", keepMoving: false, movable: false, group: 1 },
            { x: 6, y: 1, direction: "left", mode: "onestep", keepMoving: false, movable: false, group: 2 }
        ]);
    });

    it("detectors 30", () => {
        const gameInfo = {
            ...defaultGameInfo,
            blueBall: { x: 2, y: 4 },
            greenBalls: 1,
            detectors: [
                {
                    x: 2, y: 5, mode: "blueball", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "command",
                    value: "fliparea, 4, 1, 7, 4", display: "stone", activated: false,
                    activatedCount: 0, sequence: false, movable: false, condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                }
            ],
        }
        const gameVars = { ...defaultGameVars, pistonGroupsActivated: [...defaultPistonGroupsActivated] };
        const input = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 0, 16, 15, 1],
            [1, 1, 0, 0, 0, 0, 18, 17, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 0, 0, 0, 4, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const expectedOutput = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 16, 15, 0, 0, 1],
            [1, 1, 0, 0, 18, 17, 0, 0, 1],
            [1, 3, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 2, 0, 4, 0, 0, 0, 1],
            [1, 1, 255, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1],
        ];
        const info = checkPistonsTriggers(backData, input, gameInfo, gameVars, "scheduler");
        expect(input).toEqual(expectedOutput);
        expect(info).toEqual({ updated: true, explosion: false });
    });

    // Insert new tests here
});
