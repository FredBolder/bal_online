import { findElementByCoordinates, getGameDataValue, hasWeightAbove, hasWeightBelow } from "./balUtils.js";
import { hasForceLeft, hasForceRight } from "./force.js";
import { rotateActiveSides, rotateDirection } from "./rotateGame.js";

function isSpike(gameData, gameInfo, x, y, direction, obj) {
    let idx = -1;
    const gd = getGameDataValue(gameData, x, y);

    if (gd === -1) {
        return false;
    }

    let down = false;
    let left = false;
    let right = false;
    let up = false;

    switch (gd) {
        case 174:
            up = true;
            break;
        case 175:
            down = true;
            break;
        case 176:
            right = true;
            break;
        case 177:
            left = true;
            break;
        case 263: {
            if (obj === null) {
                // Ignore blue ball, because gameOverMode is used for it
                return;
            }

            idx = findElementByCoordinates(x, y, gameInfo.userObjects);
            if (idx < 0) {
                return false;
            }

            const userObject = gameInfo.userObjects[idx];
            if (userObject.shape !== 9) {
                return false;
            }

            switch (userObject.direction) {
                case "up":
                    up = true;
                    break;
                case "down":
                    down = true;
                    break;
                case "right":
                    right = true;
                    break;
                case "left":
                    left = true;
                    break;
                default:
                    break;
            }
            break;
        }
        default:
            break;
    }

    if (direction === "down" && down) {
        return true;
    }
    if (direction === "left" && left) {
        return true;
    }
    if (direction === "right" && right) {
        return true;
    }
    if (direction === "up" && up) {
        return true;
    }

    return false;
}

export function checkSpikes(backData, gameData, gameInfo, gameVars) {
    const points = [];
    const xMax = gameData[0].length - 1;
    const yMax = gameData.length - 1;

    if (gameInfo.twoBlue) {
        points.push({ x: gameInfo.blueBall1.x, y: gameInfo.blueBall1.y, object: null });
        points.push({ x: gameInfo.blueBall2.x, y: gameInfo.blueBall2.y, object: null });
    } else {
        points.push({ x: gameInfo.blueBall.x, y: gameInfo.blueBall.y, object: null });
    }

    for (let i = 0; i < gameInfo.userObjects.length; i++) {
        const obj = gameInfo.userObjects[i];
        if (obj.spikeDie && !obj.isDead) {
            points.push({ x: obj.x, y: obj.y, object: obj });
        }
    }

    for (let i = 0; i < points.length; i++) {
        const obj = points[i].object;
        const x = points[i].x;
        const y = points[i].y;

        if ((x === -1) || (y === -1)) {
            continue;
        }

        if (y < yMax) {
            if (isSpike(gameData, gameInfo, x, y + 1, "up", obj)) {
                if (hasWeightAbove(backData, gameData, gameInfo, gameVars, x, x, y + 1, false)) {
                    if (obj === null) {
                        return true;
                    } else {
                        userObjectDie(obj);
                    }
                }
            }
        }
        if (y > 0) {
            if (isSpike(gameData, gameInfo, x, y - 1, "down", obj)) {
                if (hasWeightBelow(backData, gameData, gameInfo, gameVars, x, x, y - 1, false)) {
                    if (obj === null) {
                        return true;
                    } else {
                        userObjectDie(obj);
                    }
                }
            }
        }
        if (x > 0) {
            if (isSpike(gameData, gameInfo, x - 1, y, "right", obj)) {
                if (hasForceLeft(gameData, gameInfo, x, y)) {
                    if (obj === null) {
                        return true;
                    } else {
                        userObjectDie(obj);
                    }
                }
            }
        }
        if (x < xMax) {
            if (isSpike(gameData, gameInfo, x + 1, y, "left", obj)) {
                if (hasForceRight(gameData, gameInfo, x, y)) {
                    if (obj === null) {
                        return true;
                    } else {
                        userObjectDie(obj);
                    }
                }
            }
        }
    }
    return false;
}

function userObjectDie(userObject) {
    if (userObject.isDead) {
        return;
    }

    userObject.isDead = true;
    const shape = userObject.shape;
    if (shape === 10 || shape === 11) {
        const x = userObject.x;
        const y = userObject.y;
        rotateDirection(userObject, false, x, y, x, y);
        rotateActiveSides(userObject, false, x, y, x, y);
    }
}
