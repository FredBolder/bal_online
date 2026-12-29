import { findElementByCoordinates } from "./balUtils.js";
import { globalVars } from "./glob.js";
import { objectNumberToDirection } from "./objects.js";
import { getPurpleTeleportColor } from "./teleports.js";
import { initArray } from "./utils.js";

export function getGameInfo(backData, gameData, gameInfo) {
    initGameInfo(gameInfo);
    for (let i = 0; i < gameData.length; i++) {
        for (let j = 0; j < gameData[i].length; j++) {
            const objectNumber = gameData[i][j];
            switch (objectNumber) {
                case 2:
                    gameInfo.blueBall.x = j;
                    gameInfo.blueBall.y = i;
                    break;
                case 3:
                    gameInfo.greenBalls++;
                    break;
                case 37:
                    gameInfo.detonator.x = j;
                    gameInfo.detonator.y = i;
                    break;
                case 39:
                    gameInfo.elevatorInOuts.push({ x: j, y: i, player: false, status: 0 });
                    break;
                case 8:
                case 93:
                case 94:
                    {
                        let redBall = { x: j, y: i };
                        switch (objectNumber) {
                            case 93:
                                redBall.smart = 1;
                                break;
                            case 94:
                                redBall.smart = 2;
                                break;
                            default:
                                redBall.smart = 0;
                                break;
                        }
                        redBall.direction = "none";
                        redBall.skipElevatorCount = 0;
                        redBall.skipFollowCount = 0;
                        gameInfo.redBalls.push(redBall);
                        break;
                    }
                case 106:
                case 6: {
                    let elevator = {
                        x: j,
                        y: i,
                        up: objectNumber === 106,
                        hasBlueBall: false
                    };
                    gameInfo.elevators.push(elevator);
                    break;
                }
                case 107:
                case 7: {
                    let elevator = {
                        x: j,
                        y: i,
                        right: objectNumber === 107,
                        hasBlueBall: false
                    };
                    gameInfo.horizontalElevators.push(elevator);
                    break;
                }
                case 9: {
                    let yellowBall = { x: j, y: i, direction: "none" };
                    gameInfo.yellowBalls.push(yellowBall);
                    break;
                }
                case 40: {
                    let orangeBall = { x: j, y: i, direction: "none" };
                    gameInfo.orangeBalls.push(orangeBall);
                    break;
                }
                case 31:
                case 92: {
                    // Purple teleports (170) are in backData
                    let teleport = {
                        x: j,
                        y: i,
                        selfDestructing: objectNumber === 92,
                        color: "white",
                        group: 1
                    };
                    gameInfo.teleports.push(teleport);
                    break;
                }
                case 27: {
                    let fish = {
                        x: j,
                        y: i,
                        xStart: j,
                        yStart: i,
                        maxDistX: 0,
                        direction: Math.random() > 0.5 ? 6 : 4,
                        blocked: false,
                        outOfWater: 0,
                        isDead: false
                    };
                    gameInfo.redFish.push(fish);
                    break;
                }
                case 29: {
                    let key = { x: j, y: i, color: "default" }
                    gameInfo.keys.push(key);
                    break;
                }
                case 30: {
                    let lockedDoor = { x: j, y: i, color: "default" }
                    gameInfo.lockedDoors.push(lockedDoor);
                    break;
                }
                case 91: {
                    let elec = { x: j, y: i };
                    gameInfo.electricity.push(elec);
                    break;
                }
                case 12: {
                    let damagedStone = {
                        x: j,
                        y: i,
                        status: 0
                    };
                    gameInfo.damagedStones.push(damagedStone);
                    break;
                }
                case 13: {
                    let trap = {
                        x: j,
                        y: i,
                        status: 0
                    };
                    gameInfo.trapDoors.push(trap);
                    break;
                }
                case 97: {
                    let copier = { x: j, y: i, color: "white" };
                    gameInfo.copiers.push(copier);
                    break;
                }
                case 109:
                case 110:
                case 111:
                case 112: {
                    const direction = objectNumberToDirection(objectNumber);
                    let force = { x: j, y: i, direction, movable: true };
                    gameInfo.forces.push(force);
                    break;
                }
                case 115: {
                    let yellowBallPusher = { x: j, y: i };
                    gameInfo.yellowBallPushers.push(yellowBallPusher);
                    break;
                }
                case 116: {
                    let yellowBallPushersTrigger = { x: j, y: i, pressed: false };
                    gameInfo.yellowBallPushersTriggers.push(yellowBallPushersTrigger);
                    break;
                }
                case 117: {
                    let timeBomb = { x: j, y: i, status: -1 };
                    gameInfo.timeBombs.push(timeBomb);
                    break;
                }
                case 119: {
                    let magnet = { x: j, y: i };
                    gameInfo.magnets.push(magnet);
                    break;
                }
                case 121:
                case 124: {
                    let yellowBar = {
                        x: j,
                        y: i,
                        direction: "none"
                    };
                    gameInfo.yellowBars.push(yellowBar);
                    break;
                }
                case 131: {
                    let yellowStopper = { x: j, y: i, pressed: false };
                    gameInfo.yellowStoppers.push(yellowStopper);
                    break;
                }
                case 132:
                    gameInfo.travelGate = { x: j, y: i };
                    gameInfo.hasTravelGate = true;
                    break;
                case 136: {
                    let yellowPauser = { x: j, y: i, pressed: false };
                    gameInfo.yellowPausers.push(yellowPauser);
                    break;
                }
                case 157: {
                    let musicBox = {
                        x: j,
                        y: i,
                        instrument: "xylophone",
                        volume: 90,
                        mode: "note",
                        active: false,
                        ended: false,
                        delay: 5,
                        delayCounter: 0,
                        notes: ["C4"],
                        noteIndex: 0,
                        noteOverride: "none",
                        repeat: true,
                        octaves: 1,
                        tripletStart: -1,
                        part: "bottom",
                        stepsPerMeasure: 0,
                        onOne: false,
                        chordTypeOrInterval: "?",
                        chordsPlaced: false,
                        direction: "up",
                        display: "default",
                        group: 1
                    };
                    gameInfo.musicBoxes.push(musicBox);
                    break;
                }
                case 158: {
                    let pistonTrigger = { x: j, y: i, pressed: false, group: 1 };
                    gameInfo.pistonsTriggers.push(pistonTrigger);
                    break;
                }
                case 159:
                case 161:
                case 163:
                case 165: {
                    const direction = objectNumberToDirection(objectNumber);
                    let piston = { x: j, y: i, activated: false, sticky: false, inverted: false, direction, mode: "toggle", group: 1 };
                    gameInfo.pistons.push(piston);
                    break;
                }
                case 167: {
                    let delay = { x: j, y: i, count: 0, gameTicks: 3 };
                    gameInfo.delays.push(delay);
                    break;
                }
                case 171: {
                    let conveyorBelt = { x: j, y: i, mode: "notrigger", direction: "right", group: 1 };
                    gameInfo.conveyorBelts.push(conveyorBelt);
                    break;
                }
                case 178: {
                    let mover = { x: j, y: i, direction: "right", activeSides: ["top"], mode: "all", inverted: false, counter: 0 };
                    gameInfo.movers.push(mover);
                    break;
                }
                case 198: {
                    let disappearingStone = { x: j, y: i, status: 0, countDown: false, pattern: [5, 3], patternIndex: 0, patternCounter: 0, mode: "pattern", group: 1 };
                    gameInfo.disappearingStones.push(disappearingStone);
                    break;
                }
                case 200: {
                    let whiteBallSynchroniser = {
                        x: j,
                        y: i,
                        skip: false
                    };
                    gameInfo.whiteBallSynchronisers.push(whiteBallSynchroniser);
                    break;
                }
                case 203: {
                    let pinkBall = { x: j, y: i, delete: false, counter: 0 };
                    gameInfo.pinkBalls.push(pinkBall);
                    break;
                }
                case 206: {
                    let waterWithIce = { x: j, y: i, status: 0, objectNumber: 20 };
                    gameInfo.waterWithIceObjects.push(waterWithIce);
                    break;
                }
                case 208: {
                    let copier = { x: j, y: i, color: "yellow" };
                    gameInfo.copiers.push(copier);
                    break;
                }
                case 209: {
                    let pusher = { x: j, y: i, direction: "right", mode: "onestep", keepMoving: false, movable: true, group: 1 };
                    gameInfo.pushers.push(pusher);
                    break;
                }
                case 241: {
                    let questionStone = { x: j, y: i, question: "1+1", answer: "2", disappeared: false };
                    gameInfo.questionStones.push(questionStone);
                    break;
                }
                case 242:
                case 245: {
                    const color = objectNumber === 242 ? "purple" : "white";
                    let answerBall = { x: j, y: i, answer: "2", color, mode: "answerball", delete: false };
                    gameInfo.answerBalls.push(answerBall);
                    break;
                }
                case 243: {
                    let fish = {
                        x: j,
                        y: i,
                        xStart: j,
                        yStart: i,
                        maxDistX: 0,
                        direction: Math.random() > 0.5 ? 6 : 4,
                        palette: 2,
                        shape: 2,
                        tail: 2,
                        fins: 3,
                        stripes: 5,
                        tailStripes: 0,
                        eyePercentage: 50,
                        pupilPercentage: 40,
                        eyeOffsetX: 0,
                        eyeOffsetY: -10,
                        blocked: false,
                        outOfWater: 0,
                        isDead: false,
                        counter: 0,
                        answer: "fish"
                    };
                    gameInfo.tropicalFish.push(fish);
                    break;
                }
                case 244: {
                    let changer = {
                        x: j,
                        y: i,
                        color1: "lightblue",
                        color2: "white",
                        horizontal: false,
                        ready: true
                    };
                    gameInfo.changers.push(changer);
                    break;
                }
                case 248: {
                    let jellyfish = {
                        x: j,
                        y: i,
                        time: 0,
                        outOfWater: 0,
                        isDead: false
                    };
                    gameInfo.jellyfish.push(jellyfish);
                    break;
                }
                case 251: {
                    let food = {
                        x: j,
                        y: i,
                        floats: true,
                        foodLeft: 8,
                        counter: 0,
                    };
                    gameInfo.fishFood.push(food);
                    break;
                }
                case 253: {
                    let brownBall = { x: j, y: i, delete: false, counter: 0 };
                    gameInfo.brownBalls.push(brownBall);
                    break;
                }
                case 255: {
                    let detector = {
                        x: j, y: i, mode: "all", oneTime: false, oneCommand: false, activeSides: ["top"], range: 1, target: "group",
                        value: "", display: "default", activated: false, activatedCount: 0, sequence: false, movable: true,
                        condition: "", event: "", text: "", group: 1, group2: 0, randomChance: 0, previousRandom: 0
                    };
                    gameInfo.detectors.push(detector);
                    break;
                }
                case 257: {
                    let flamethrower = {
                        x: j, y: i, mode: "group", active: false, gameTicks: 0, elapsed: 0, direction: "right", range: 3, display: "default",
                        movable: true, group: 1
                    };
                    gameInfo.flamethrowers.push(flamethrower);
                    break;
                }
                case 263: {
                    let userObject = { x: j, y: i, targetX: 0, targetY: 0, mode: "static", color1: "stone", color2: "stone", color3: "stone", shape: 1, parameters: [50, 50, 50, 50], 
                        direction: "up", movable: true, movableByForce: false, id: 0, 
                        delIfNearSameId: false, delete: false, combustible: false, activeSides: [], gameOverMode: "none", gameTicks: 0, elapsed: 0, canFall: false, 
                        canJumpHigh: false, canSwim: false, elecDie: false, spikeDie: false, waterDie: false, isDead: false, range: 5, answer: "uo", group: 1 };
                    gameInfo.userObjects.push(userObject);
                    break;
                }
                default:
                    break;
            }
            switch (backData[i][j]) {
                case 22: {
                    let lava = { x: j, y: i }
                    gameInfo.lava.push(lava);
                    break;
                }
                case 170: {
                    // The other teleports (31 and 92) are in gameData
                    let teleport = {
                        x: j,
                        y: i,
                        selfDestructing: true,
                        color: getPurpleTeleportColor(),
                        group: 1
                    };
                    gameInfo.teleports.push(teleport);
                    break;
                }
                case 252: {
                    let seaAnemone = {
                        x: j,
                        y: i,
                        palette: 1,
                        shape: 1
                    };
                    gameInfo.seaAnemones.push(seaAnemone);
                    break;
                }
                default:
                    break;
            }
        }
    }
    return gameInfo;
}

export function getInfoByCoordinates(backData, gameData, gameInfo, x, y, all) {
    let backInfo = "";
    let objectNumber = 0;
    let extraBackInfo = "Additional object information not found!";
    let extraInfo = "Additional object information not found!";
    let firstNote = "";
    let idx = -1;
    let info = "";
    let obj = null;
    let result = "";

    objectNumber = gameData[y][x];
    if (all) {
        switch (backData[y][x]) {
            case 20:
                backInfo = "Water surface";
                break;
            case 22:
                idx = findElementByCoordinates(x, y, gameInfo.lava);
                if (idx >= 0) {
                    extraBackInfo = `Index: ${idx}`;
                }
                backInfo = `Lava, ` + extraBackInfo;
                break;
            case 23:
                backInfo = "Water";
                break;
            case 25:
                backInfo = "Ladder";
                break;
            case 80:
                backInfo = "Horizontal rope";
                break;
            case 90:
                backInfo = "Horizontal ladder";
                break;
            case 137:
                backInfo = "Vertical rope";
                break;
            case 170:
                idx = findElementByCoordinates(x, y, gameInfo.teleports);
                if (idx >= 0) {
                    obj = gameInfo.teleports[idx];
                    extraBackInfo = `Self-destructing: ${obj.selfDestructing}, Color: ${obj.color}, Group: ${obj.group}`;
                }
                backInfo = `Purple self-destructing teleport, ` + extraBackInfo;
                break;
            case 252:
                idx = findElementByCoordinates(x, y, gameInfo.seaAnemones);
                if (idx >= 0) {
                    obj = gameInfo.seaAnemones[idx];
                    extraBackInfo = `palette: ${obj.palette}, shape: ${obj.shape}`;
                }
                backInfo = `Sea anemone, ` + extraBackInfo;
                break;
            case 258:
                backInfo = "Background stone";
                break;
            default:
                backInfo = "";
                break;
        }
    }

    switch (objectNumber) {
        case 157:
            idx = findElementByCoordinates(x, y, gameInfo.musicBoxes);
            if (idx >= 0) {
                firstNote = "none";
                obj = gameInfo.musicBoxes[idx];
                if (obj.notes.length > 0) {
                    firstNote = obj.notes[0];
                }
                extraInfo = `Instrument: ${obj.instrument}, Volume: ${obj.volume}, Mode: ${obj.mode}, Active: ${obj.active}, Ended: ${obj.ended}, `;
                extraInfo += `Delay: ${obj.delay}, Number of notes: ${obj.notes.length}, First note: ${firstNote}, Note index: ${obj.noteIndex}, `;
                extraInfo += `Note override: ${obj.noteOverride}, Repeat: ${obj.repeat}, Octaves: ${obj.octaves}, Steps per measure: ${obj.stepsPerMeasure}, `;
                extraInfo += `On one: ${obj.onOne}, Part: ${obj.part}, Direction: ${obj.direction}, Display: ${obj.display}, Group: ${obj.group}`;
            }
            info = `Music box, ` + extraInfo;
            break;
        case 158:
            idx = findElementByCoordinates(x, y, gameInfo.pistonsTriggers);
            if (idx >= 0) {
                obj = gameInfo.pistonsTriggers[idx];
                extraInfo = `Pressed: ${obj.pressed}, Group: ${obj.group}`;
            }
            info = `Pistons trigger, ` + extraInfo;
            break;
        case 159:
        case 161:
        case 163:
        case 165:
            idx = findElementByCoordinates(x, y, gameInfo.pistons);
            if (idx >= 0) {
                obj = gameInfo.pistons[idx];
                extraInfo = `Activated: ${obj.activated}, Group: ${obj.group}, Direction: ${obj.direction}, Mode: ${obj.mode}, Sticky: ${obj.sticky}, Inverted: ${obj.inverted}`;
            }
            info = `Piston, ` + extraInfo;
            break;
        case 167:
            idx = findElementByCoordinates(x, y, gameInfo.delays);
            if (idx >= 0) {
                obj = gameInfo.delays[idx];
                extraInfo = `Game ticks: ${obj.gameTicks}`;
            }
            info = `Delay, ` + extraInfo;
            break;
        case 171:
            idx = findElementByCoordinates(x, y, gameInfo.conveyorBelts);
            if (idx >= 0) {
                obj = gameInfo.conveyorBelts[idx];
                extraInfo = `Direction: ${obj.direction}, Mode: ${obj.mode}, Group: ${obj.group}`;
            }
            info = `Conveyor belt, ` + extraInfo;
            break;
        case 178:
            idx = findElementByCoordinates(x, y, gameInfo.movers);
            if (idx >= 0) {
                obj = gameInfo.movers[idx];
                extraInfo = `Direction: ${obj.direction}, Active sides: ${obj.activeSides}, Mode: ${obj.mode}, Inverted: ${obj.inverted}, Counter: ${obj.counter}`;
            }
            info = `Mover, ` + extraInfo;
            break;
        default:
            break;
    }

    if (all) {
        if (objectNumber >= 210 && objectNumber <= 225) {
            objectNumber = -10;
        }
        switch (objectNumber) {
            case -10:
                info = `Stone shape`;
                break;
            case 1:
                info = `Stone`;
                break;
            case 2:
                info = `Blue ball (player)`;
                break;
            case 3:
                info = `Small green ball`;
                break;
            case 4:
                info = `White ball`;
                break;
            case 5:
                info = `Light blue ball`;
                break;
            case 6:
            case 106:
                idx = findElementByCoordinates(x, y, gameInfo.elevators);
                if (idx >= 0) {
                    obj = gameInfo.elevators[idx];
                    extraInfo = `Up: ${obj.up}, Has blue ball: ${obj.hasBlueBall}`;
                }
                info = `Elevator, ` + extraInfo;
                break;
            case 7:
            case 107:
                idx = findElementByCoordinates(x, y, gameInfo.horizontalElevators);
                if (idx >= 0) {
                    obj = gameInfo.horizontalElevators[idx];
                    extraInfo = `Right: ${obj.right}, Has blue ball: ${obj.hasBlueBall}`;
                }
                info = `Horizontal elevator, ` + extraInfo;
                break;
            case 8:
            case 93:
            case 94:
                idx = findElementByCoordinates(x, y, gameInfo.redBalls);
                if (idx >= 0) {
                    obj = gameInfo.redBalls[idx];
                    extraInfo = `Smart: ${obj.smart}, Direction: ${obj.direction}, Skip elevator count: ${obj.skipElevatorCount}, Skip follow count: ${obj.skipFollowCount}`;
                }
                info = `Red ball, ` + extraInfo;
                break;
            case 9:
                idx = findElementByCoordinates(x, y, gameInfo.yellowBalls);
                if (idx >= 0) {
                    obj = gameInfo.yellowBalls[idx];
                    extraInfo = `Direction: ${obj.direction}`;
                }
                info = `Yellow ball, ` + extraInfo;
                break;
            case 10:
                info = `One direction port right`;
                break;
            case 11:
                info = `One direction port left`;
                break;
            case 12:
                idx = findElementByCoordinates(x, y, gameInfo.damagedStones);
                if (idx >= 0) {
                    obj = gameInfo.damagedStones[idx];
                    extraInfo = `Status: ${obj.status}`;
                }
                info = `Damaged stone, ` + extraInfo;
                break;
            case 13:
                idx = findElementByCoordinates(x, y, gameInfo.trapDoors);
                if (idx >= 0) {
                    obj = gameInfo.trapDoors[idx];
                    extraInfo = `Status: ${obj.status}`;
                }
                info = `Trap door, ` + extraInfo;
                break;
            case 14:
                info = `Trap door half open`;
                break;
            case 15:
                info = `Triangle stone bottom left`;
                break;
            case 16:
                info = `Triangle stone bottom right`;
                break;
            case 17:
                info = `Triangle stone top left`;
                break;
            case 18:
                info = `Triangle stone top right`;
                break;
            case 21:
                info = `Palm tree trunk part`;
                break;
            case 24:
                info = `Panagiotis (creator of this level)`;
                break;
            case 26:
                info = `Diving glasses`;
                break;
            case 27:
                idx = findElementByCoordinates(x, y, gameInfo.redFish);
                if (idx >= 0) {
                    obj = gameInfo.redFish[idx];
                    extraInfo = `Start position: (${obj.xStart}, ${obj.yStart}), Max horizontal distance: ${obj.maxDistX}, `;
                    extraInfo += `Direction: ${obj.direction}, Blocked: ${obj.blocked}, Out of water: ${obj.outOfWater}, Dead: ${obj.isDead}`;
                }
                info = `Red fish, ` + extraInfo;
                break;
            case 28:
                info = `Purple ball`;
                break;
            case 29:
                idx = findElementByCoordinates(x, y, gameInfo.keys);
                if (idx >= 0) {
                    obj = gameInfo.keys[idx];
                    extraInfo = `Color: ${obj.color}`;
                }
                info = `Key, ` + extraInfo;
                break;
            case 30:
                idx = findElementByCoordinates(x, y, gameInfo.lockedDoors);
                if (idx >= 0) {
                    obj = gameInfo.lockedDoors[idx];
                    extraInfo = `Color: ${obj.color}`;
                }
                info = `Locked door, ` + extraInfo;
                break;
            case 31:
                idx = findElementByCoordinates(x, y, gameInfo.teleports);
                if (idx >= 0) {
                    obj = gameInfo.teleports[idx];
                    extraInfo = `Self-destructing: ${obj.selfDestructing}, Color: ${obj.color}, Group: ${obj.group}`;
                }
                info = `Teleport, ` + extraInfo;
                break;
            case 34:
                info = `Pickaxe`;
                break;
            case 35:
                info = `Weak stone`;
                break;
            case 36:
                info = `Bomb`;
                break;
            case 37:
                info = `Detonator`;
                break;
            case 38:
                info = `Explosion`;
                break;
            case 39:
                idx = findElementByCoordinates(x, y, gameInfo.elevatorInOuts);
                if (idx >= 0) {
                    obj = gameInfo.elevatorInOuts[idx];
                    extraInfo = `Player: ${obj.player}, Status: ${obj.status}`;
                }
                info = `Elevator entrance and exit, ` + extraInfo;
                break;
            case 40:
                idx = findElementByCoordinates(x, y, gameInfo.orangeBalls);
                if (idx >= 0) {
                    obj = gameInfo.orangeBalls[idx];
                    extraInfo = `Direction: ${obj.direction}`;
                }
                info = `Orange ball, ` + extraInfo;
                break;
            case 81:
                info = `Propeller`;
                break;
            case 82:
                info = `Gray ball one move`;
                break;
            case 83:
                info = `Gray ball`;
                break;
            case 84:
                info = `Yellow direction changer 1`;
                break;
            case 85:
                info = `Yellow direction changer 2`;
                break;
            case 86:
                info = `Yellow direction changer 3`;
                break;
            case 87:
                info = `One direction port up`;
                break;
            case 88:
                info = `One direction port down`;
                break;
            case 89:
                info = `Game rotator right`;
                break;
            case 91:
                info = `Electricity`;
                break;
            case 92:
                idx = findElementByCoordinates(x, y, gameInfo.teleports);
                if (idx >= 0) {
                    obj = gameInfo.teleports[idx];
                    extraInfo = `Self-destructing: ${obj.selfDestructing}, Color: ${obj.color}, Group: ${obj.group}`;
                }
                info = `Self-destructing teleport, ` + extraInfo;
                break;
            case 95:
                info = `Mirror 1`;
                break;
            case 96:
                info = `Mirror 2`;
                break;
            case 97:
            case 208:
                idx = findElementByCoordinates(x, y, gameInfo.copiers);
                if (idx >= 0) {
                    obj = gameInfo.copiers[idx];
                    extraInfo = `Color: ${obj.color}`;
                }
                info = `Copier, ` + extraInfo;
                break;
            case 98:
                info = `Gray ball two moves`;
                break;
            case 99:
                info = `Small weak stone`;
                break;
            case 100:
                info = `Purple bar left`;
                break;
            case 101:
                info = `Purple bar right`;
                break;
            case 102:
                info = `Purple bar middle`;
                break;
            case 103:
                info = `Purple bar top`;
                break;
            case 104:
                info = `Purple bar bottom`;
                break;
            case 105:
                info = `Light bulb`;
                break;
            case 108:
                info = `Small ladder`;
                break;
            case 109:
            case 110:
            case 111:
            case 112:
                idx = findElementByCoordinates(x, y, gameInfo.forces);
                if (idx >= 0) {
                    obj = gameInfo.forces[idx];
                    extraInfo = `Direction: ${obj.direction}, Movable: ${obj.movable}`;
                }
                info = `Force, ` + extraInfo;
                break;
            case 113:
                info = `Water surface right`;
                break;
            case 114:
                info = `Water surface left`;
                break;
            case 115:
                info = `Yellow pusher`;
                break;
            case 116:
                idx = findElementByCoordinates(x, y, gameInfo.yellowBallPushersTriggers);
                if (idx >= 0) {
                    obj = gameInfo.yellowBallPushersTriggers[idx];
                    extraInfo = `Pressed: ${obj.pressed}`;
                }
                info = `Yellow pushers trigger, ` + extraInfo;
                break;
            case 117:
                idx = findElementByCoordinates(x, y, gameInfo.timeBombs);
                if (idx >= 0) {
                    obj = gameInfo.timeBombs[idx];
                    extraInfo = `Status: ${obj.status}`;
                }
                info = `Time bomb, ` + extraInfo;
                break;
            case 118:
                info = `Coil spring`;
                break;
            case 119:
                info = `Magnet`;
                break;
            case 120:
                info = `Time freezer`;
                break;
            case 121:
            case 124:
                idx = findElementByCoordinates(x, y, gameInfo.yellowBars);
                if (idx >= 0) {
                    obj = gameInfo.yellowBars[idx];
                    extraInfo = `Direction: ${obj.direction}`;
                }
                info = `Yellow bar, ` + extraInfo;
                break;
            case 122:
                info = `Yellow bar right`;
                break;
            case 123:
                info = `Yellow bar middle`;
                break;
            case 125:
                info = `Yellow bar bottom`;
                break;
            case 126:
                info = `Light blue bar left`;
                break;
            case 127:
                info = `Light blue bar right`;
                break;
            case 128:
                info = `Light blue bar middle`;
                break;
            case 129:
                info = `Light blue bar top`;
                break;
            case 130:
                info = `Light blue bar bottom`;
                break;
            case 131:
                idx = findElementByCoordinates(x, y, gameInfo.yellowStoppers);
                if (idx >= 0) {
                    obj = gameInfo.yellowStoppers[idx];
                    extraInfo = `Pressed: ${obj.pressed}`;
                }
                info = `Yellow stopper, ` + extraInfo;
                break;
            case 132:
                info = `Travel gate`;
                break;
            case 133:
                info = `Yellow diamond`;
                break;
            case 134:
                info = `Blue diamond`;
                break;
            case 135:
                info = `Red diamond`;
                break;
            case 136:
                idx = findElementByCoordinates(x, y, gameInfo.yellowPausers);
                if (idx >= 0) {
                    obj = gameInfo.yellowPausers[idx];
                    extraInfo = `Pressed: ${obj.pressed}`;
                }
                info = `Yellow pauser, ` + extraInfo;
                break;
            case 138:
                info = `Yellow direction changer 4`;
                break;
            case 139:
                info = `Yellow direction changer 5`;
                break;
            case 140:
                info = `Small silver ball`;
                break;
            case 141:
                info = `Quarter circle stone bottom left`;
                break;
            case 142:
                info = `Quarter circle stone bottom right`;
                break;
            case 143:
                info = `Quarter circle stone top left`;
                break;
            case 144:
                info = `Quarter circle stone top right`;
                break;
            case 145:
                info = `Half stone left`;
                break;
            case 146:
                info = `Half stone right`;
                break;
            case 147:
                info = `Half stone top`;
                break;
            case 148:
                info = `Half stone bottom`;
                break;
            case 149:
                info = `Quarter stone bottom left`;
                break;
            case 150:
                info = `Quarter stone bottom right`;
                break;
            case 151:
                info = `Quarter stone top left`;
                break;
            case 152:
                info = `Quarter stone top right`;
                break;
            case 153:
                info = `Stone pattern 1`;
                break;
            case 154:
                info = `Stone pattern 2`;
                break;
            case 155:
                info = `Yellow ball synchroniser`;
                break;
            case 156:
                info = `Yellow slowdowner`;
                break;
            case 160:
                info = `Piston up extended part`;
                break;
            case 162:
                info = `Piston down extended part`;
                break;
            case 164:
                info = `Piston left extended part`;
                break;
            case 166:
                info = `Piston right extended part`;
                break;
            case 168:
                info = `Small blue ball`;
                break;
            case 169:
                info = `Door`;
                break;
            case 172:
                info = `Conveyor belt middle`;
                break;
            case 173:
                info = `Conveyor belt right`;
                break;
            case 174:
                info = `Spike up`;
                break;
            case 175:
                info = `Spike down`;
                break;
            case 176:
                info = `Spike right`;
                break;
            case 177:
                info = `Spike left`;
                break;
            case 179:
                info = `Yellow star`;
                break;
            case 180:
                info = `Blue star`;
                break;
            case 181:
                info = `Silver star`;
                break;
            case 182:
                info = `Red star`;
                break;
            case 183:
                info = `Game rotator left`;
                break;
            case 184:
                info = `Gravity changer up`;
                break;
            case 185:
                info = `Gravity changer down`;
                break;
            case 186:
                info = `Major chord`;
                break;
            case 187:
                info = `Minor chord`;
                break;
            case 188:
                info = `Augmented chord`;
                break;
            case 189:
                info = `Diminished chord`;
                break;
            case 190:
                info = `Suspended second chord`;
                break;
            case 191:
                info = `Suspended fourth chord`;
                break;
            case 192:
                info = `Small white ball`;
                break;
            case 193:
                info = `Teleports creator`;
                break;
            case 194:
                info = `Self-destructing teleports creator`;
                break;
            case 195:
                info = `Small light blue ball`;
                break;
            case 196:
                info = `Small yellow ball`;
                break;
            case 197:
                info = `Small purple ball`;
                break;
            case 198:
                idx = findElementByCoordinates(x, y, gameInfo.disappearingStones);
                if (idx >= 0) {
                    obj = gameInfo.disappearingStones[idx];
                    extraInfo = `Mode: ${obj.mode}, Status: ${obj.status}, Pattern: ${JSON.stringify(obj.pattern)}, Group: ${obj.group}`;
                }
                info = `Disappearing stone, ` + extraInfo;
                break;
            case 199:
                info = `Shrinker`;
                break;
            case 200:
                idx = findElementByCoordinates(x, y, gameInfo.whiteBallSynchronisers);
                if (idx >= 0) {
                    obj = gameInfo.whiteBallSynchronisers[idx];
                    extraInfo = `object information found`;
                }
                info = `White ball synchroniser, ` + extraInfo;
                break;
            case 203:
                idx = findElementByCoordinates(x, y, gameInfo.pinkBalls);
                if (idx >= 0) {
                    obj = gameInfo.pinkBalls[idx];
                    extraInfo = `Delete: ${obj.delete}, Counter:  ${obj.counter}`;
                }
                info = `Pink ball, ` + extraInfo;
                break;
            case 201:
                info = `Small red ball`;
                break;
            case 202:
                info = `Small orange ball`;
                break;
            case 204:
                info = `Small pink ball`;
                break;
            case 205:
                info = `Freeze gun`;
                break;
            case 206:
                idx = findElementByCoordinates(x, y, gameInfo.waterWithIceObjects);
                if (idx >= 0) {
                    obj = gameInfo.waterWithIceObjects[idx];
                    extraInfo = `Status: ${obj.status}, Object number: ${obj.objectNumber}`;
                }
                info = `Water with a layer of ice on top, ` + extraInfo;
                break;
            case 207:
                info = `Phase ability`;
                break;
            case 209:
                idx = findElementByCoordinates(x, y, gameInfo.pushers);
                if (idx >= 0) {
                    obj = gameInfo.pushers[idx];
                    extraInfo = `Mode: ${obj.mode}, Direction: ${obj.direction}, Keep moving: ${obj.keepMoving}, Movable: ${obj.movable}, Group: ${obj.group}`;
                }
                info = `Pusher, ` + extraInfo;
                break;
            case 226:
                info = `Dominant seventh chord`;
                break;
            case 227:
                info = `Major seventh chord`;
                break;
            case 228:
                info = `Perfect fifth interval`;
                break;
            case 229:
                info = `Perfect eighth interval`;
                break;
            case 230:
                info = `Perfect fourth interval`;
                break;
            case 231:
                info = `Major second interval`;
                break;
            case 232:
                info = `Minor third interval`;
                break;
            case 233:
                info = `Major third interval`;
                break;
            case 241:
                idx = findElementByCoordinates(x, y, gameInfo.questionStones);
                if (idx >= 0) {
                    obj = gameInfo.questionStones[idx];
                    extraInfo = `Question: ${obj.question}`;
                    if (globalVars.createLevel) {
                        extraInfo += `, Answer: ${obj.answer}`;
                    }
                }
                info = `Question stone, ` + extraInfo;
                break;
            case 242:
            case 245:
                idx = findElementByCoordinates(x, y, gameInfo.answerBalls);
                if (idx >= 0) {
                    obj = gameInfo.answerBalls[idx];
                    extraInfo = `Answer: ${obj.answer}, Mode: ${obj.mode}, Color: ${obj.color}, Delete: ${obj.delete}`;
                }
                info = `Answer ball, ` + extraInfo;
                break;
            case 243:
                idx = findElementByCoordinates(x, y, gameInfo.tropicalFish);
                if (idx >= 0) {
                    obj = gameInfo.tropicalFish[idx];
                    extraInfo = `Start position: (${obj.xStart}, ${obj.yStart}), Max horizontal distance: ${obj.maxDistX}, `;
                    extraInfo += `Direction: ${obj.direction}, Palette: ${obj.palette}, Shape: ${obj.shape}, `;
                    extraInfo += `Tail: ${obj.tail}, Fins: ${obj.fins}, Stripes: ${obj.stripes}, Tail stripes: ${obj.tailStripes}, Eye percentage: ${obj.eyePercentage}, `;
                    extraInfo += `Pupil percentage: ${obj.pupilPercentage}, Eye offset X: ${obj.eyeOffsetX}, Eye offset Y: ${obj.eyeOffsetY}, `;
                    extraInfo += `Blocked: ${obj.blocked}, Out of water: ${obj.outOfWater}, Dead: ${obj.isDead}`;
                    if (globalVars.createLevel) {
                        extraInfo += `, Answer: ${obj.answer}`;
                    }
                }
                info = `Tropical fish, ` + extraInfo;
                break;
            case 244:
                idx = findElementByCoordinates(x, y, gameInfo.changers);
                if (idx >= 0) {
                    obj = gameInfo.changers[idx];
                    extraInfo = `Color 1: ${obj.color1}, Color 2: ${obj.color2}, Horizontal: ${obj.horizontal}, Ready: ${obj.ready}`;
                }
                info = `Changer, ` + extraInfo;
                break;
            case 246:
                info = `Elevator direction changer 1`;
                break;
            case 247:
                info = `Elevator direction changer 2`;
                break;
            case 248:
                idx = findElementByCoordinates(x, y, gameInfo.jellyfish);
                if (idx >= 0) {
                    obj = gameInfo.jellyfish[idx];
                    extraInfo = `Out of water: ${obj.outOfWater}, Dead: ${obj.isDead}`;
                }
                info = `Jellyfish, ` + extraInfo;
                break;
            case 249:
                info = `Coral reef plant`;
                break;
            case 250:
                info = `Fish food in pot`;
                break;
            case 251:
                idx = findElementByCoordinates(x, y, gameInfo.fishFood);
                if (idx >= 0) {
                    obj = gameInfo.fishFood[idx];
                    extraInfo = `Floats: ${obj.floats}, Food left: ${obj.foodLeft}`;
                }
                info = `Fish food, ` + extraInfo;
                break;
            case 253:
                idx = findElementByCoordinates(x, y, gameInfo.brownBalls);
                if (idx >= 0) {
                    obj = gameInfo.brownBalls[idx];
                    extraInfo = `Delete: ${obj.delete}, Counter:  ${obj.counter}`;
                }
                info = `Brown ball, ` + extraInfo;
                break;
            case 254:
                info = `Small brown ball`;
                break;
            case 255:
                idx = findElementByCoordinates(x, y, gameInfo.detectors);
                if (idx >= 0) {
                    obj = gameInfo.detectors[idx];
                    extraInfo = `Mode: ${obj.mode}, One-command: ${obj.oneCommand}, One-time: ${obj.oneTime}, Active sides: ${obj.activeSides}, ` +
                        `Range: ${obj.range}, Target: ${obj.target}, Value: ${obj.value}, Display: ${obj.display}, ` +
                        `Activated: ${obj.activated}, Activated count: ${obj.activatedCount}, ` +
                        `Sequence: ${obj.sequence}, Movable: ${obj.movable}, Condition: ${obj.condition}, ` +
                        `Event: ${obj.event}, Text: ${obj.text}, Group: ${obj.group}, Group 2: ${obj.group2}, Random chance: ${obj.randomChance}`;
                }
                info = `Detector, ` + extraInfo;
                break;
            case 256:
                info = `Spike ball`;
                break;
            case 257:
                idx = findElementByCoordinates(x, y, gameInfo.flamethrowers);
                if (idx >= 0) {
                    obj = gameInfo.flamethrowers[idx];
                    extraInfo = `Mode: ${obj.mode}, Active: ${obj.active}, Game ticks: ${obj.gameTicks}, Elapsed: ${obj.elapsed}, `;
                    extraInfo += `Direction: ${obj.direction}, Range: ${obj.range}, Display: ${obj.display}, Movable: ${obj.movable}, Group:  ${obj.group}`;
                }
                info = `Flamethrower, ` + extraInfo;
                break;
            case 259:
                info = `Quarter circle stone concave bottom left`;
                break;
            case 260:
                info = `Quarter circle stone concave bottom right`;
                break;
            case 261:
                info = `Quarter circle stone concave top left`;
                break;
            case 262:
                info = `Quarter circle stone concave top right`;
                break;
            case 263:
                idx = findElementByCoordinates(x, y, gameInfo.userObjects);
                if (idx >= 0) {                    
                    obj = gameInfo.userObjects[idx];
                    extraInfo = `Target X: ${obj.targetX}, Target Y: ${obj.targetY}, Mode: ${obj.mode}, Color 1: ${obj.color1}, Color 2: ${obj.color2}, Color 3: ${obj.color3}, Shape: ${obj.shape}, `; 
                    extraInfo += `Parameters: ${obj.parameters}, Direction: ${obj.direction}, Movable: ${obj.movable}, Movable by force: ${obj.movableByForce}, ID:  ${obj.id}, `;
                    extraInfo += `Delete if near to same ID:  ${obj.delIfNearSameId}, Combustible: ${obj.combustible}, Active sides: ${obj.activeSides}, `;
                    extraInfo += `Game over mode: ${obj.gameOverMode}, Game ticks: ${obj.gameTicks}, Elapsed: ${obj.elapsed}, Can fall: ${obj.canFall}, Can jump high: ${obj.canJumpHigh}, Can swim: ${obj.canSwim}, `;
                    extraInfo += `Die by electricity: ${obj.elecDie}, Die by spike: ${obj.spikeDie}, Die by water: ${obj.waterDie}, Dead: ${obj.isDead}, Range: ${obj.range}, Answer: ${obj.answer}, Group: ${obj.group}`;
                }
                info = `User object, ` + extraInfo;
                break;
            default:
                break;
        }
    }


    if (backInfo !== "") {
        backInfo = "Background object: " + backInfo;
    }

    if (info !== "") {
        info = "Object: " + info;
    }

    if (all || (info !== "")) {
        if (info !== "") {
            info += ", ";
        }
        info += `Position: (${x}, ${y})`;
    }

    if (all) {
        if (backInfo !== "") {
            backInfo += "\n";
        }
        result = backInfo + info;
    } else {
        result = info;
    }
    return result;
}

export function initGameInfo(info) {
    info.action = "";
    initArray(info, "answerBalls");
    info.blueBall1 = { x: -1, y: -1 };
    info.blueBall2 = { x: -1, y: -1 };
    info.blueBall = info.blueBall1;
    initArray(info, "brownBalls");
    initArray(info, "changers");
    initArray(info, "conveyorBelts");
    initArray(info, "copiers");
    initArray(info, "damagedStones");
    initArray(info, "detectors");
    initArray(info, "disappearingStones");
    initArray(info, "delays");
    info.detonator = { x: -1, y: -1 };
    initArray(info, "electricity");
    info.electricityActive = false;
    info.electricityMode = "pattern";
    initArray(info, "elevatorInOuts");
    initArray(info, "elevators");
    initArray(info, "fishFood");
    initArray(info, "flamethrowers");
    initArray(info, "forces");
    info.greenBalls = 0;
    info.hasBlueKey = false;
    info.hasBrownBall = false;
    info.hasCoilSpring = false;
    info.hasDivingGlasses = false;
    info.hasFishFood = false;
    info.hasFreezeGun = false;
    info.hasGreenKey = false;
    info.hasKey = false;
    info.hasLadder = false;
    info.hasLightBlueBall = false;
    initArray(info, "lockedDoors");
    info.hasOrangeBall = false;
    info.hasPickaxe = false;
    info.hasPinkBall = false;
    info.hasPinkKey = false;
    info.hasPropeller = false;
    info.hasPurpleBall = false;
    info.hasPurpleKey = false;
    info.hasRedBall = false;
    info.hasRedKey = false;
    info.hasSelfDestructingTeleportsCreator = false;
    info.hasShrinker = false;
    info.hasTelekineticPower = false;
    info.hasTeleportsCreator = false;
    info.hasTravelGate = false;
    info.hasWeakStone = false;
    info.hasWhiteBall = false;
    info.hasWhiteKey = false;
    info.hasYellowBall = false;
    info.hasYellowKey = false;
    initArray(info, "horizontalElevators");
    initArray(info, "jellyfish");
    initArray(info, "keys");
    info.lastMusicBox = null;
    initArray(info, "lava");
    info.levelCanHaveSpikeBalls = false;
    initArray(info, "magnets");
    initArray(info, "movers");
    initArray(info, "musicBoxes");
    initArray(info, "orangeBalls");
    initArray(info, "pinkBalls");
    initArray(info, "pistons");
    initArray(info, "pistonsTriggers");
    info.player = 1;
    info.playerCanMoveStones = false;
    initArray(info, "pushers");
    initArray(info, "questionStones");
    initArray(info, "redBalls");
    initArray(info, "redFish");
    initArray(info, "seaAnemones");
    info.spikeBallLooksLikeStone = false;
    initArray(info, "teleports");
    initArray(info, "timeBombs");
    initArray(info, "trapDoors");
    info.travelGate = { x: -1, y: -1 };
    initArray(info, "tropicalFish");
    info.twoBlue = false;
    info.twoBlueConnected = false;
    info.userKey1 = "Delete";
    info.userKey2 = ".";
    initArray(info, "userObjects");
    initArray(info, "waterWithIceObjects");
    initArray(info, "whiteBallSynchronisers");
    initArray(info, "yellowBalls");
    initArray(info, "yellowBallPushers");
    initArray(info, "yellowBallPushersTriggers");
    initArray(info, "yellowBars");
    initArray(info, "yellowPausers");
    initArray(info, "yellowStoppers");
}

export function initGameVars(vars) {
    vars.ballPushersActive = false;
    initArray(vars, "bgcolor");
    vars.brownCountTo = 5;
    vars.checkFishOutOfWaterCounter = 0;
    vars.colorElevator = "#464646";
    vars.colorElevatorArrow = "white";
    vars.colorWater = "#00005A";
    vars.conveyorBeltAngleLeft = Math.PI * 2;
    vars.conveyorBeltAngleRight = 0;
    vars.conveyorBeltCounter = 0;
    vars.conveyorBeltCountTo = 5;
    vars.currentLevel = 200;
    vars.darkPercentage = 0;
    vars.disappearingStonesCounter = 0;
    vars.disappearingStonesCountTo = 5;
    vars.displaySize = { columns: 0, rows: 0 };
    vars.elecActiveSaved = false;
    vars.electricityCounter = 0;
    vars.elevatorCounter = 0;
    vars.elevatorCountTo = 5;
    vars.explosionCounter = 0;
    vars.extra = 0;
    initArray(vars, "fgcolor");
    vars.fishCounter = 0;
    vars.fishCountTo = 12;
    vars.fishFoodCountTo = 5;
    vars.gameOver = false;
    vars.gateTravelling = 0;
    vars.gravity = "down";
    vars.hint = "";
    vars.iceCountTo = 250;
    vars.iceMeltsFromAmbientTemperature = true;
    initArray(vars, "ignorePattern");
    vars.laser = null;
    vars.lavaCanMove = false;
    vars.lavaCounter = 0;
    vars.lavaCountTo = 10;
    vars.message = "";
    vars.messageBackground = "black";
    vars.messageBorder = "white";
    vars.messageColor = "white";
    vars.messagePosition = "bottom";
    vars.messageCounter = 0;
    vars.messageTicks = 100;
    vars.moverCountTo = 0;
    vars.orangeCounter = 0;
    vars.phaseTicks = 250;
    vars.pinkCountTo = 5;
    initArray(vars, "pistonGroupsActivated");
    for (let i = 0; i < 32; i++) {
        vars.pistonGroupsActivated.push(false);
    }
    vars.pistonsRepeatFastModeActive = false;
    vars.pistonsRepeatFastModeCounter = 0;
    vars.pistonsRepeatFastModeCountTo = 15;
    vars.pistonsRepeatSlowModeActive = false;
    vars.pistonsRepeatSlowModeCounter = 0;
    vars.pistonsRepeatSlowModeCountTo = 1;
    vars.plantsSwayAmount = 10;
    vars.plantsSwaySpeed = 10;
    vars.pushersCounter = 0;
    vars.pushersCountTo = 5;
    vars.redBallDisplayOverride = "none";
    vars.redCounter = 0;
    vars.refreshCounter = 0;
    vars.refreshCountTo = 12;
    vars.remainingPhaseTicks = 0;
    vars.restorePoint = 1;
    vars.scroll = { x: 0, y: 0 };
    vars.seaAnemonesSwayAmount = 50;
    vars.seaAnemonesSwaySpeed = 10;
    vars.skipFalling = 0;
    vars.soundBurningInLava = true;
    vars.soundEating = true;
    vars.soundOpeningDoor = true;
    vars.startlevelmessage = "";
    vars.stonePattern = 0;
    vars.swapLeftRight = false;
    vars.teleporting = 0;
    vars.timeBombsTime = 100;
    vars.timeFreezer = 0;
    vars.tropicalFishCountToOverride = 0;
    vars.userInt1 = 0;
    vars.userInt2 = 0;
    vars.userInt3 = 0;
    vars.userInt4 = 0;
    vars.userObjectCounter = 0;
    vars.userObjectCountTo = 12;
    vars.wave1 = 0;
    vars.waveDirection = "right";
    vars.waveHeight = 30;
    vars.waveLength = 50;
    vars.waveSpeed = 50;
    vars.whiteBallDisplayOverride = "none";
    vars.yellowCounter = 0;
    vars.yellowCountTo = 1;
    vars.yellowPaused = false;
    vars.yellowSlowCounter = 0;
    vars.yellowSlowdownerDurationTicks = 250;
}

export function switchPlayer(gameInfo) {
    if (gameInfo.twoBlue) {
        if (gameInfo.player === 2) {
            gameInfo.player = 1;
        } else {
            gameInfo.player = 2;
        }
    } else {
        gameInfo.player = 1;
    }
    if (gameInfo.player === 2) {
        gameInfo.blueBall = gameInfo.blueBall2;
    } else {
        gameInfo.blueBall = gameInfo.blueBall1;
    }
}

