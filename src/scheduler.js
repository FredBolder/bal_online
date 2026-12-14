import { checkComparisons, updateWeight } from "./answerBalls.js";
import { checkFalling, findElementByCoordinates, } from "./balUtils.js";
import { moveConveyorBelts } from "./conveyorBelts.js";
import { checkChangers } from "./changers.js";
import { checkCopiers } from "./copiers.js";
import { checkDamagedStones } from "./damagedStones.js";
import { checkDelays } from "./delays.js";
import { checkDetonator } from "./detonator.js";
import { checkDisappearingStones } from "./disappearingStones.js";
import { checkGameOver } from "./gameOver.js";
import { checkForces } from "./force.js";
import { clearBitMapLava } from "./drawLevel.js";
import { checkElevatorInOuts, moveElevators, moveHorizontalElevators } from "./elevators.js";
import { moveFish } from "./fish.js";
import { moveFishFood } from "./fishFood.js";
import { checkIce } from "./freeze.js";
import { checkJellyfish } from "./jellyfish.js";
import { checkLava, moveLava } from "./lava.js";
import { checkMagnets } from "./magnets.js";
import { checkMovers } from "./movers.js";
//import { checkMusicBoxes } from "./musicBoxes.js";
import { checkBrownBalls, moveBrownBalls } from "./brownBalls.js";
import { moveOrangeBalls } from "./orangeBalls.js";
import { movePinkBalls } from "./pinkBalls.js";
import { checkPistonsDetector, checkPistonsTriggers, pistonsRepeatFast, pistonsRepeatSlow } from "./pistons.js";
import { checkPushers } from "./pushers.js";
import { checkQuestionStones } from "./questionStones.js";
import { checkPurpleTeleports, deleteTeleports, findTheOtherTeleport } from "./teleports.js";
import { moveRedBalls } from "./redBalls.js";
import { checkTimeBombs } from "./timeBombs.js";
import { checkTrapDoors } from "./trapDoors.js";
import { moveTropicalFish } from "./tropicalFish.js";
import { checkFishOutOfWater } from "./water.js";
import { checkWhiteBallSynchronisers } from "./whiteBallSynchronisers.js";
import { moveYellowBalls, stopYellowBallsThatAreBlocked } from "./yellowBalls.js";
import { moveYellowBars } from "./yellowBars.js";
import { checkYellowPausers } from "./yellowPausers.js";
import { checkYellowPushersTriggers } from "./yellowPushers.js";
import { checkYellowStoppers } from "./yellowStoppers.js";
import { checkFlames } from "./flamethrowers.js";
import { globalVars } from "./glob.js";
import { checkUserObjects, moveUserObject } from "./userObjects.js";

export async function gameScheduler(backData, gameData, gameInfo, gameVars, checkAll = true) {
    let info = {};

    let gateTravelling = false;
    let playSounds = [];
    let updateCanvas = false;
    let updateGreen = false;
    let updateLevelNumber = false;

    function addSound(sound) {
        if (!playSounds.includes(sound)) {
            playSounds.push(sound);
        }
    }

    function processResult(result) {
        if (Object.hasOwn(result, "update") && result.update === true) {
            updateCanvas = true;
        }
        if (Object.hasOwn(result, "sound") && result.sound !== "") {
            addSound(result.sound);
        }
        if (Object.hasOwn(result, "gameOver") && result.gameOver === true) {
            gameVars.gameOver = true;
            updateCanvas = true;
        }
    }

    if (globalVars.schedulerBusy) {
        return { gateTravelling, playSounds, updateCanvas, updateGreen, updateLevelNumber };
    }

    globalVars.schedulerBusy = true;

    try {
        const currentTime = performance.now();
        if (globalVars.startTime === null) {
            globalVars.startTime = currentTime;
        }
        const elapsedTime = currentTime - globalVars.startTime;
        globalVars.elapsedSeconds = Math.floor(elapsedTime / 1000);
        globalVars.elapsedMinutes = Math.floor(elapsedTime / 60000);

        if (gameVars.message !== "") {
            if (gameVars.messageCounter < gameVars.messageTicks) {
                if (gameVars.messageCounter === 0) {
                    updateCanvas = true;
                }
                gameVars.messageCounter++;
            } else {
                gameVars.messageCounter = 0;
                gameVars.message = "";
                updateCanvas = true;
            }
        }

        if (checkAll) {
            if (gameVars.remainingPhaseTicks > 0) {
                gameVars.remainingPhaseTicks--;
            }
            if (gameVars.timeFreezer > 0) {
                gameVars.timeFreezer--;
            }
        }

        if (checkMagnets(gameInfo)) {
            addSound("magnet");
        }

        if (checkAll) {
            if (checkQuestionStones(gameData, gameInfo)) {
                updateCanvas = true;
            }

            updateWeight(backData, gameData, gameInfo, gameVars);
            if (checkComparisons(gameData, gameInfo)) {
                updateCanvas = true;
            }

            if (checkDelays(backData, gameData, gameInfo, gameVars)) {
                updateCanvas = true;
            }

            // if (checkMusicBoxes(backData, gameData, gameInfo, gameVars)) {
            //     updateCanvas = true;
            // }

            if (checkPurpleTeleports(backData, gameData, gameInfo)) {
                updateCanvas = true;
                addSound("teleport");
            }

            info = checkTrapDoors(backData, gameData, gameInfo, gameVars);
            if (info.sound) {
                addSound("trap");
            }
            if (info.updated) {
                updateCanvas = true;
            }
            info = checkDamagedStones(backData, gameData, gameInfo, gameVars);
            if (info.sound === 1) {
                addSound("breaking1");
            }
            if (info.sound === 2) {
                addSound("breaking2");
            }
            if (info.update) {
                updateCanvas = true;
            }
            if (gameVars.disappearingStonesCounter >= gameVars.disappearingStonesCountTo) {
                gameVars.disappearingStonesCounter = 0;
                info = checkDisappearingStones(gameData, gameInfo);
                if (info.update) {
                    updateCanvas = true;
                }
            }
            gameVars.disappearingStonesCounter++;

            if (checkIce(backData, gameData, gameInfo, gameVars)) {
                updateCanvas = true;
            }

            info = checkWhiteBallSynchronisers(backData, gameData, gameInfo, gameVars);
            if (info.update) {
                updateCanvas = true;
            }
        }

        if (checkForces(gameData, gameInfo)) {
            updateCanvas = true;
        }

        if (checkAll) {
            info = checkChangers(backData, gameData, gameInfo);
            if (info.updated) {
                updateCanvas = true;
            }

            info = checkCopiers(gameData, gameInfo);
            if (info.updated) {
                updateCanvas = true;
            }

            // Animation
            gameVars.refreshCounter++;
            if (gameVars.refreshCounter >= gameVars.refreshCountTo) {
                gameVars.refreshCounter = 0;
                clearBitMapLava();
                updateCanvas = true;
            }

            if ((gameVars.timeFreezer === 0) && ((gameInfo.redFish.length > 0) ||
                (gameInfo.tropicalFish.length > 0) || (gameInfo.jellyfish.length > 0))) {
                if (gameVars.fishCounter >= gameVars.fishCountTo) {
                    gameVars.fishCounter = 0;
                    moveFish(backData, gameData, gameInfo);
                    updateCanvas = true;
                }
                gameVars.fishCounter++;

                if (moveTropicalFish(backData, gameData, gameInfo, gameVars)) {
                    updateCanvas = true;
                }

                if (gameVars.checkFishOutOfWaterCounter >= 10) {
                    gameVars.checkFishOutOfWaterCounter = 0;
                    checkFishOutOfWater(backData, gameInfo);
                }
                gameVars.checkFishOutOfWaterCounter++;
            }

            gameVars.wave1++;
            if (gameVars.wave1 > 5) {
                gameVars.wave1 = 1;
                gameVars.wave2++;
                if (gameVars.wave2 > 3) {
                    gameVars.wave2 = 1;
                }
                updateCanvas = true;
            }

            if (gameVars.timeFreezer === 0) {
                if (checkMovers(gameData, gameInfo, gameVars)) {
                    updateCanvas = true;
                }

                if (gameVars.elevatorCounter >= gameVars.elevatorCountTo) {
                    gameVars.elevatorCounter = 0;
                    if (moveElevators(backData, gameData, gameInfo, gameVars)) {
                        updateCanvas = true;
                    }
                    if (moveHorizontalElevators(backData, gameData, gameInfo, gameVars)) {
                        updateCanvas = true;
                    }
                }
                gameVars.elevatorCounter++;

                if (checkElevatorInOuts(gameData, gameInfo, gameVars)) {
                    updateCanvas = true;
                }

                if ((gameVars.conveyorBeltCounter === gameVars.conveyorBeltCountTo) ||
                    (gameVars.conveyorBeltCounter === Math.round(gameVars.conveyorBeltCountTo * 0.5))) {
                    updateCanvas = true;
                    gameVars.conveyorBeltAngleLeft -= Math.PI / 4;
                    if (gameVars.conveyorBeltAngleLeft <= 0) {
                        gameVars.conveyorBeltAngleLeft = Math.PI * 2;
                    }
                    gameVars.conveyorBeltAngleRight += Math.PI / 4;
                    if (gameVars.conveyorBeltAngleRight >= Math.PI * 2) {
                        gameVars.conveyorBeltAngleRight = 0;
                    }
                }

                if (gameVars.conveyorBeltCounter >= gameVars.conveyorBeltCountTo) {
                    gameVars.conveyorBeltCounter = 0;
                    if (moveConveyorBelts(gameData, gameInfo, gameVars)) {
                        updateCanvas = true;

                    }
                }
                gameVars.conveyorBeltCounter++;

                if (gameVars.redCounter > 0) {
                    gameVars.redCounter--;
                } else {
                    gameVars.redCounter = 2;
                    info = moveRedBalls(backData, gameData, gameInfo, gameVars);
                    if (info.updated) {
                        updateCanvas = true;
                    }
                    if (info.eating) {
                        addSound("eat");
                    }
                }
            }

            if (!gameVars.yellowPaused) {
                if (gameVars.yellowSlowCounter > 0) {
                    gameVars.yellowSlowCounter--;
                }
                if (gameVars.yellowCounter > 0) {
                    if (gameVars.yellowCounter === 1) {
                        stopYellowBallsThatAreBlocked(gameData, gameInfo.yellowBalls);
                    }
                    gameVars.yellowCounter--;
                } else {
                    if (gameVars.yellowSlowCounter > 0) {
                        gameVars.yellowCounter = gameVars.yellowCountTo * 5;
                    } else {
                        gameVars.yellowCounter = gameVars.yellowCountTo;
                    }
                    if (moveYellowBalls(gameData, gameInfo.yellowBalls)) {
                        updateCanvas = true;
                    }
                    if (moveYellowBars(backData, gameData, gameInfo, gameVars)) {
                        updateCanvas = true;
                    }
                }
            }
            if (gameVars.orangeCounter > 0) {
                gameVars.orangeCounter--;
            } else {
                gameVars.orangeCounter = 1;
                if (moveOrangeBalls(backData, gameData, gameInfo, gameVars)) {
                    updateCanvas = true;
                }
            }

            if (gameVars.explosionCounter > 0) {
                gameVars.explosionCounter--;
            } else {
                info = checkDetonator(backData, gameData, gameInfo, gameVars, false);
                if (info.explosion) {
                    addSound("explosion");
                    gameVars.explosionCounter = 2;
                }
                if (info.updated) {
                    updateCanvas = true;
                }
            }

            if (gameVars.timeFreezer === 0) {
                info = checkTimeBombs(backData, gameData, gameInfo);
                if (info.explosion) {
                    addSound("explosion");
                }
                if (info.updated) {
                    updateCanvas = true;
                }
                if (info.gameOver) {
                    gameVars.gameOver = true;
                    updateCanvas = true;
                }
            }
        }

        if ((gameInfo.pistons.length > 0) || (gameInfo.pistonsTriggers.length > 0) ||
            (gameInfo.musicBoxes.length > 0) || (gameInfo.conveyorBelts.length > 0) ||
            (gameInfo.pushers.length > 0) || (gameInfo.detectors.length > 0) || (gameInfo.disappearingStones.length > 0)) {
            info = checkPistonsDetector(gameData, gameInfo);
            if (info.updated) {
                updateCanvas = true;
            }
            info = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "scheduler");
            if (info.explosion) {
                addSound("explosion");
                gameVars.explosionCounter = 2;
            }
            if (info.updated) {
                updateCanvas = true;
                updateGreen = true;
            }

            if (gameVars.pushersCounter >= gameVars.pushersCountTo) {
                gameVars.pushersCounter = 0;
                info = checkPushers(gameData, gameInfo);
                if (info.updated) {
                    updateCanvas = true;
                }
            }
            gameVars.pushersCounter++;

            if (gameVars.pistonsRepeatFastModeCounter > 0) {
                gameVars.pistonsRepeatFastModeCounter--;
            } else {
                gameVars.pistonsRepeatFastModeCounter = gameVars.pistonsRepeatFastModeCountTo;
                if (pistonsRepeatFast(gameData, gameInfo, gameVars)) {
                    updateCanvas = true;
                }
                if (gameVars.pistonsRepeatSlowModeCounter > 0) {
                    gameVars.pistonsRepeatSlowModeCounter--;
                } else {
                    gameVars.pistonsRepeatSlowModeCounter = gameVars.pistonsRepeatSlowModeCountTo;
                    if (pistonsRepeatSlow(gameData, gameInfo, gameVars)) {
                        updateCanvas = true;
                    }
                }
            }
        }

        info = checkYellowPushersTriggers(backData, gameData, gameInfo, gameVars, false);
        if (info.updated) {
            updateCanvas = true;
        }
        checkYellowPausers(backData, gameData, gameInfo, gameVars, false);
        checkYellowStoppers(backData, gameData, gameInfo, gameVars, false);

        if (checkAll) {
            if (gameInfo.teleports.length > 0) {
                let teleport1 = -1;
                let teleport2 = -1;
                switch (gameVars.teleporting) {
                    case 1:
                        addSound("teleport");
                        gameVars.teleporting = 2;
                        break;
                    case 2:
                        teleport1 = findElementByCoordinates(gameInfo.blueBall.x, gameInfo.blueBall.y, gameInfo.teleports);
                        if (teleport1 >= 0) {
                            if (gameInfo.teleports[teleport1].selfDestructing) {
                                gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 0;
                            } else {
                                gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 31;
                            }
                            teleport2 = findTheOtherTeleport(teleport1, gameInfo.teleports);
                            if (teleport2 >= 0) {
                                gameInfo.blueBall.x = gameInfo.teleports[teleport2].x;
                                gameInfo.blueBall.y = gameInfo.teleports[teleport2].y;
                            }
                            if (gameInfo.teleports[teleport1].selfDestructing) {
                                deleteTeleports("white", true, gameInfo.teleports[teleport1].group, gameInfo);
                            }
                        }
                        gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 2;
                        updateCanvas = true;
                        gameVars.teleporting = 0;
                        break;
                    default:
                        break;
                }
            }

            if (gameInfo.hasTravelGate && (gameVars.gateTravelling > 0)) {
                gateTravelling = true;
            }

            if ((gameVars.timeFreezer === 0) && (gameInfo.electricity.length > 0)) {
                if (gameVars.electricityCounter > 110) {
                    gameVars.electricityCounter = 0;
                }
                if (gameInfo.electricityMode === "pattern") {
                    if (
                        (gameVars.electricityCounter > 50 && gameVars.electricityCounter < 60) ||
                        (gameVars.electricityCounter > 90 && gameVars.electricityCounter < 100)
                    ) {
                        gameInfo.electricityActive = true;
                    } else {
                        gameInfo.electricityActive = false;
                    }
                }
                if ((gameInfo.electricityMode === "command") && (gameVars.electricityCounter <= 0)) {
                    gameInfo.electricityActive = false;
                }
                if (!gameVars.elecActiveSaved && gameInfo.electricityActive) {
                    addSound("electricity");
                }
                if (
                    gameInfo.electricityActive ||
                    gameVars.elecActiveSaved !== gameInfo.electricityActive
                ) {
                    updateCanvas = true;
                }
                gameVars.elecActiveSaved = gameInfo.electricityActive;
                if (gameInfo.electricityMode === "command") {
                    if (gameVars.electricityCounter > 0) {
                        gameVars.electricityCounter--;
                    }
                } else {
                    gameVars.electricityCounter++;
                }
            }

            if (movePinkBalls(backData, gameData, gameInfo, gameVars)) {
                updateCanvas = true;
            }

            if (moveBrownBalls(backData, gameData, gameInfo, gameVars)) {
                updateCanvas = true;
            }
            if (checkBrownBalls(gameData, gameInfo)) {
                updateCanvas = true;
            }

            if ((gameVars.timeFreezer === 0) && (gameInfo.userObjects.length > 0)) {
                if (gameVars.userObjectCounter >= gameVars.userObjectCountTo) {
                    gameVars.userObjectCounter = 0;
                    if (moveUserObject(gameData, gameInfo, gameVars)) {
                        updateCanvas = true;
                    }
                }
                gameVars.userObjectCounter++;
            }

            info = checkUserObjects(backData, gameData, gameInfo, gameVars);
            processResult(info);

            if (moveFishFood(backData, gameData, gameInfo, gameVars)) {
                updateCanvas = true;
            }

            info = checkFalling(backData, gameData, gameInfo, gameVars);
            processResult(info);

            if (gameVars.lavaCanMove) {
                if (gameVars.lavaCounter >= gameVars.lavaCountTo) {
                    gameVars.lavaCounter = 0;
                    info = moveLava(backData, gameData, gameInfo, gameVars);
                    processResult(info);
                }
                gameVars.lavaCounter++;
            }

            info = checkLava(backData, gameData, gameInfo, gameVars);
            processResult(info);

            info = checkFlames(backData, gameData, gameInfo);
            processResult(info);

            info = checkJellyfish(backData, gameData, gameInfo);
            processResult(info);
        }

        if (updateCanvas) {
            const gameOverResult = checkGameOver(backData, gameData, gameInfo, gameVars);
            for (let i = 0; i < gameOverResult.playSounds.length; i++) {
                const snd = gameOverResult.playSounds[i];
                addSound(snd);
            }
        }
    }
    catch (err) {
        console.log(`Error in gameScheduler: ${err}`);
    }
    finally {
        globalVars.schedulerBusy = false;
    }

    return { gateTravelling, playSounds, updateCanvas, updateGreen, updateLevelNumber };
}

export function schedulerTime() {
    return 50; // was 50
}

