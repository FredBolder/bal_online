import { findElementByCoordinates, getGameDataValue, hasWeightAbove, hasWeightBelow, moveObject } from "./balUtils";
import { hasForceLeft, hasForceRight } from "./force.js";
import { dist } from "./graphicUtils.js";
import { rotateActiveSides, rotateDirection } from "./rotateGame.js";
import { setArray, tryParseInt } from "./utils";
import { inWater } from "./water.js";

export function changeGravity(gameInfo, gameVars) {
  for (let i = 0; i < gameInfo.userObjects.length; i++) {
    const userObject = gameInfo.userObjects[i];
    if (userObject.shape !== 11) continue;

    const direction = userObject.direction;
    if (direction !== "up" && direction !== "down") continue;
    if (gameVars.gravity === "down" && userObject.direction === "up") continue;
    if (gameVars.gravity === "up" && userObject.direction === "down") continue;

    const x = userObject.x;
    const y = userObject.y;
    rotateDirection(userObject, false, x, y, x, y);
    rotateDirection(userObject, false, x, y, x, y);
    rotateActiveSides(userObject, false, x, y, x, y);
    rotateActiveSides(userObject, false, x, y, x, y);
  }
}

export function changeParameter(gameInfo, x, y, p, decrease) {
  const step = decrease ? -1 : 1;
  let idx = -1;

  if (p < 1 || p > 4) {
    return idx;
  }

  idx = findElementByCoordinates(x, y, gameInfo.userObjects);

  if (idx < 0) {
    return idx;
  }

  const obj = gameInfo.userObjects[idx];

  if (p > obj.parameters.length) {
    return idx;
  }

  let value = obj.parameters[p - 1] + step;
  if (value < 0) {
    value = 100;
  }
  if (value > 100) {
    value = 0;
  }
  obj.parameters[p - 1] = value;

  return idx;
}

export function changeParameters(gameInfo, x, y, parameters) {
  let idx = -1;

  if (!Array.isArray(parameters)) {
    return idx;
  }

  if (parameters.length !== 4) {
    return idx;
  }

  idx = findElementByCoordinates(x, y, gameInfo.userObjects);

  if (idx < 0) {
    return idx;
  }

  const obj = gameInfo.userObjects[idx];

  for (let i = 0; i < obj.parameters.length; i++) {
    // -1 = Do not change current value
    if ((i < parameters.length) && parameters[i] !== -1) {
      obj.parameters[i] = parameters[i];
    }
  }

  return idx;
}

export function changeUserObjectPalette(obj, decrease) {
  const brickPalettes = [
    { color1: "#46494B", color2: "#9B9B95", color3: "#9B9B95" },
    { color1: "#A64B35", color2: "#C8BBA5", color3: "#C8BBA5" },
    { color1: "#B66A45", color2: "#D2C5AD", color3: "#D2C5AD" },
    { color1: "#93604B", color2: "#B8AA96", color3: "#B8AA96" },
    { color1: "#674638", color2: "#B5A38D", color3: "#B5A38D" },
    { color1: "#E3DCCB", color2: "#B8B3A8", color3: "#B8B3A8" },
    { color1: "#C6A77A", color2: "#D8CEB9", color3: "#D8CEB9" },
    { color1: "#713B32", color2: "#C5B9A5", color3: "#C5B9A5" },
    { color1: "#858585", color2: "#C0BDB5", color3: "#C0BDB5" },
    { color1: "#B65335", color2: "#D7C5A5", color3: "#D7C5A5" },

    { color1: "#BBA58A", color2: "#9B8B78", color3: "#9B8B78" },
  ];

  const ghostPalettes = [
    { color1: "#FFFFFF", color2: "#30343B", color3: "#30343B" },
    { color1: "#DCEBFF", color2: "#243B53", color3: "#243B53" },
    { color1: "#E5F4E8", color2: "#244B3D", color3: "#244B3D" },
    { color1: "#F2E6FF", color2: "#49345F", color3: "#49345F" },
    { color1: "#FFE8EC", color2: "#633B49", color3: "#633B49" },
    { color1: "#FFF1CC", color2: "#5C4823", color3: "#5C4823" },
    { color1: "#DDF4F2", color2: "#24565A", color3: "#24565A" },
    { color1: "#FCE3C5", color2: "#67412D", color3: "#67412D" },
    { color1: "#E7E9ED", color2: "#343B46", color3: "#343B46" },
    { color1: "#E8F0D3", color2: "#3F522B", color3: "#3F522B" },
  ];

  const meanderPalettes = [
    { color1: "#173D65", color2: "#F3E8D0", color3: "#F3E8D0" },
    { color1: "#F3E8D0", color2: "#173D65", color3: "#173D65" },
    { color1: "#D6B36A", color2: "#172D42", color3: "#172D42" },
    { color1: "#172D42", color2: "#D6B36A", color3: "#D6B36A" },
    { color1: "#29231F", color2: "#D9A477", color3: "#D9A477" },
    { color1: "#D9A477", color2: "#29231F", color3: "#29231F" },
    { color1: "#24618A", color2: "#F5F5EE", color3: "#F5F5EE" },
    { color1: "#F5F5EE", color2: "#24618A", color3: "#24618A" },
  ];

  const monsterPalettes = [
    { color1: "#3F8F68", color2: "#BFE3A5", color3: "#1D4938" },
    { color1: "#3478A8", color2: "#B8DCEC", color3: "#183B59" },
    { color1: "#C45A45", color2: "#F2C2A8", color3: "#642D2A" },
    { color1: "#8B6BB1", color2: "#D8C6E8", color3: "#44305C" },
    { color1: "#D49A35", color2: "#F5D98E", color3: "#65451D" },
    { color1: "#3C9C9A", color2: "#B5E4D9", color3: "#1E5051" },
    { color1: "#A84F78", color2: "#E8B8CB", color3: "#57283F" },
    { color1: "#7C8F3D", color2: "#D7DDA0", color3: "#3A4523" },
    { color1: "#D07832", color2: "#F5CC91", color3: "#66371F" },
    { color1: "#5674B9", color2: "#C1D0F0", color3: "#26385E" },

    { color1: "#9B684F", color2: "#DEC3A4", color3: "#493126" },
    { color1: "#4D8A85", color2: "#B9D8C8", color3: "#254744" },
    { color1: "#B04B3E", color2: "#EDB7A5", color3: "#5B2524" },
    { color1: "#6E9852", color2: "#D0E2A8", color3: "#344B2B" },
    { color1: "#AE83C1", color2: "#E4D2EE", color3: "#50395D" },
    { color1: "#2F7F9B", color2: "#A9DCE5", color3: "#164353" },
    { color1: "#C06C86", color2: "#F0C9D2", color3: "#653344" },
    { color1: "#A58A45", color2: "#E8DCA5", color3: "#51421F" },
    { color1: "#5B6E62", color2: "#C9D7BB", color3: "#2B3D34" },
    { color1: "#BB6A3C", color2: "#F0C6A0", color3: "#62351F" },

    { color1: "#6D7FBD", color2: "#CCD3F0", color3: "#30395F" },
    { color1: "#8A5E46", color2: "#D8B69A", color3: "#42291E" },
    { color1: "#3F927F", color2: "#B7E3C9", color3: "#1E4D42" },
    { color1: "#B05E9A", color2: "#E9BDE0", color3: "#512B4D" },
    { color1: "#82913D", color2: "#DBDDA0", color3: "#3F481F" },
    { color1: "#4C6F91", color2: "#C1D8E8", color3: "#263C52" },
    { color1: "#C17A54", color2: "#F3D0B2", color3: "#633A2B" },
    { color1: "#7869A6", color2: "#D2C6E8", color3: "#3A3159" },
    { color1: "#7C9B9E", color2: "#D1E2DD", color3: "#344B50" },
    { color1: "#B78B32", color2: "#F2DEA0", color3: "#584016" },

    // Green, teal and warm contrasts
    { color1: "#3F8F68", color2: "#E6A6A1", color3: "#1D4938" },
    { color1: "#3C9C9A", color2: "#DDA3C1", color3: "#1E5051" },
    { color1: "#7C8F3D", color2: "#C8A1D4", color3: "#3A4523" },
    { color1: "#4D8A85", color2: "#E5B68F", color3: "#254744" },
    { color1: "#6E9852", color2: "#D99BA7", color3: "#344B2B" },

    // Blue and orange contrasts
    { color1: "#3478A8", color2: "#E8B56B", color3: "#183B59" },
    { color1: "#5674B9", color2: "#E6A28E", color3: "#26385E" },
    { color1: "#2F7F9B", color2: "#E6C16B", color3: "#164353" },
    { color1: "#6D7FBD", color2: "#D6A28C", color3: "#30395F" },
    { color1: "#4C6F91", color2: "#D9A76F", color3: "#263C52" },

    // Purple and yellow contrasts
    { color1: "#8B6BB1", color2: "#D8B86C", color3: "#44305C" },
    { color1: "#AE83C1", color2: "#A9CFB0", color3: "#50395D" },
    { color1: "#7869A6", color2: "#D9A5B5", color3: "#3A3159" },
    { color1: "#B05E9A", color2: "#A5C9B0", color3: "#512B4D" },
    { color1: "#A84F78", color2: "#B1CBA0", color3: "#57283F" },

    // Red, orange and turquoise contrasts
    { color1: "#C45A45", color2: "#8FC9C0", color3: "#642D2A" },
    { color1: "#B04B3E", color2: "#A8C6DC", color3: "#5B2524" },
    { color1: "#D07832", color2: "#7CAFC0", color3: "#66371F" },
    { color1: "#BB6A3C", color2: "#86B6A9", color3: "#62351F" },
    { color1: "#C06C86", color2: "#9BB8D1", color3: "#653344" },
  ];

  const sheetMusicPalettes = [
    // Classic
    { color1: "#202124", color2: "#FFFFFF", color3: "#FFFFFF" },
    { color1: "#29251F", color2: "#F5F0E4", color3: "#F5F0E4" },

    // Vintage paper
    { color1: "#4B3526", color2: "#E8D6B5", color3: "#E8D6B5" },
    { color1: "#282828", color2: "#F2E6C9", color3: "#F2E6C9" },
    { color1: "#493D2C", color2: "#E6D5AD", color3: "#E6D5AD" },

    // Subtle color variations
    { color1: "#26384A", color2: "#E6EFF5", color3: "#E6EFF5" },
    { color1: "#263D35", color2: "#E7EFE4", color3: "#E7EFE4" },
    { color1: "#49364F", color2: "#F0E8F2", color3: "#F0E8F2" },
    { color1: "#3D4148", color2: "#E5E7E8", color3: "#E5E7E8" },
    { color1: "#5B302D", color2: "#F4E4DF", color3: "#F4E4DF" },
  ];

  const shape = obj.shape;
  let color1 = obj.color1;
  let color2 = obj.color2;
  let color3 = obj.color3;
  let idx = -1;

  let palettes = null;

  switch (shape) {
    case 6:
      palettes = brickPalettes;
      break;
    case 7:
      palettes = sheetMusicPalettes;
      break;
    case 8:
      palettes = meanderPalettes;
      break;
    case 10:
      palettes = ghostPalettes;
      break;
    case 11:
      palettes = monsterPalettes;
      break;
    default:
      break;
  }

  if (palettes === null || palettes.length < 1) {
    return;
  }

  idx = -1;

  for (let i = 0; i < palettes.length; i++) {
    const palette = palettes[i];
    if (color1 === palette.color1 && color2 === palette.color2 && color3 === palette.color3) {
      idx = i;
      break;
    }
  }

  if (idx === -1) {
    idx = 0;
  } else {
    if (decrease) {
      idx--;
    } else {
      idx++;
    }
  }
  if (idx < 0) {
    idx = palettes.length - 1;
  }
  if (idx >= palettes.length) {
    idx = 0;
  }

  obj.color1 = palettes[idx].color1;
  obj.color2 = palettes[idx].color2;
  obj.color3 = palettes[idx].color3;
}

export function checkUserObjects(backData, gameData, gameInfo, gameVars) {
  let gameOver = false;
  let update = false;

  // Delete if near same ID
  for (let i = 0; i < gameInfo.userObjects.length; i++) {
    const userObject = gameInfo.userObjects[i];

    if (!userObject.delIfNearSameId) {
      continue;
    }

    const x = userObject.x;
    const y = userObject.y;

    const points = [
      [x, y - 1],
      [x, y + 1],
      [x - 1, y],
      [x + 1, y]
    ];

    for (let j = 0; j < points.length; j++) {
      const [x, y] = points[j];
      const gd = getGameDataValue(gameData, x, y);

      if (gd !== 263) {
        continue;
      }
      const idx = findElementByCoordinates(x, y, gameInfo.userObjects);
      if (idx < 0) {
        continue;
      }
      const obj = gameInfo.userObjects[idx];
      if (userObject.id !== obj.id) {
        continue;
      }
      userObject.delete = true;
      update = true;
      break;
    }
  }

  if (update) {
    for (let i = 0; i < gameInfo.userObjects.length; i++) {
      const userObject = gameInfo.userObjects[i];
      if (userObject.delete) {
        gameData[userObject.y][userObject.x] = 0;
      }
    }

    gameInfo.userObjects.splice(0, gameInfo.userObjects.length,
      ...gameInfo.userObjects.filter(obj => !obj.delete)
    );
  }

  // Check water
  for (let i = 0; i < gameInfo.userObjects.length; i++) {
    const userObject = gameInfo.userObjects[i];
    if (!userObject.waterDie || userObject.isDead) {
      continue;
    }

    if (inWater(userObject.x, userObject.y, backData)) {
      userObject.isDead = true;
      const shape = userObject.shape;
      if (shape === 11) {
        const x = userObject.x;
        const y = userObject.y;
        rotateDirection(userObject, false, x, y, x, y);
        rotateActiveSides(userObject, false, x, y, x, y);
      }
    }
  }

  // Check game over
  for (let i = 0; i < gameInfo.userObjects.length; i++) {
    let force = false;
    let near = false;
    const userObject = gameInfo.userObjects[i];
    if (userObject.gameOverMode === "none" || userObject.isDead) {
      continue;
    }
    for (let j = 0; j < userObject.activeSides.length; j++) {
      const side = userObject.activeSides[j];
      let x = -1;
      let y = -1;
      switch (side) {
        case "bottom":
          x = userObject.x;
          y = userObject.y + 1;
          break;
        case "left":
          x = userObject.x - 1;
          y = userObject.y;
          break;
        case "right":
          x = userObject.x + 1;
          y = userObject.y;
          break;
        case "top":
          x = userObject.x;
          y = userObject.y - 1;
          break;
        default:
          break;
      }
      const gd = getGameDataValue(gameData, x, y);
      if (gd !== 2) {
        continue;
      }
      near = true;
      switch (userObject.gameOverMode) {
        case "nearactiveside":
          return { gameOver: true, update: true };
        case "toolongnearactiveside":
          if (userObject.elapsed >= userObject.gameTicks) {
            return { gameOver: true, update: true };
          }
          break;
        case "forceonactiveside":
        case "forcetoolongonactiveside": {
          let hasForce = false;
          switch (side) {
            case "bottom":
              hasForce = hasWeightBelow(backData, gameData, gameInfo, gameVars, userObject.x, userObject.x, userObject.y, false);
              break;
            case "left":
              hasForce = hasForceRight(gameData, gameInfo, userObject.x, userObject.y);
              break;
            case "right":
              hasForce = hasForceLeft(gameData, gameInfo, userObject.x, userObject.y);
              break;
            case "top":
              hasForce = hasWeightAbove(backData, gameData, gameInfo, gameVars, userObject.x, userObject.x, userObject.y, false);
              break;
            default:
              break;
          }
          if (hasForce) {
            force = true;
            if (userObject.gameOverMode === "forceonactiveside" || userObject.elapsed >= userObject.gameTicks) {
              return { gameOver: true, update: true };
            }
            break;
          }
          break;
        }
        default:
          break;
      }
    }
    if (userObject.gameOverMode === "forcetoolongonactiveside") {
      if (force) {
        userObject.elapsed++;
      } else {
        userObject.elapsed = 0;
      }
    }
    if (userObject.gameOverMode === "toolongnearactiveside") {
      if (near) {
        userObject.elapsed++;
      } else {
        userObject.elapsed = 0;
      }
    }
  }

  return { gameOver, update };
}

export function gameOverModes() {
  return ["forceonactiveside", "forcetoolongonactiveside", "nearactiveside", "none", "toolongnearactiveside"];
}

export function moveUserObject(backData, gameData, gameInfo, gameVars) {
  let update = false;

  const gravityDown = (gameVars.gravity === "down");

  for (let i = 0; i < gameInfo.userObjects.length; i++) {
    let empty = false;
    let emptyAbove = false;
    let emptyAbove2 = false;
    let emptyAboveLeft = false;
    let emptyAboveLeft2 = false;
    let emptyAboveRight = false;
    let emptyAboveRight2 = false;
    let emptyBelow = false;
    let emptyBelow2 = false;
    let emptyBelowLeft = false;
    let emptyBelowLeft2 = false;
    let emptyBelowRight = false;
    let emptyBelowRight2 = false;
    let emptyLeft = false;
    let emptyRight = false;
    const userObject = gameInfo.userObjects[i];
    const canFall = userObject.canFall;
    const canJumpHigh = userObject.canJumpHigh;
    const mode = userObject.mode;
    const range = userObject.range;
    const x = userObject.x;
    const y = userObject.y;
    const swim = (userObject.canSwim && (getGameDataValue(backData, x, y) === 23));
    const xb1 = gameInfo.blueBall1.x;
    const yb1 = gameInfo.blueBall1.y;
    const xb2 = gameInfo.blueBall2.x;
    const yb2 = gameInfo.blueBall2.y;
    let targetX = -1;
    let targetY = -1;
    let newX = x;
    let newY = y;

    if (userObject.isDead) {
      continue;
    }

    if (mode !== "movetoplayer" && mode !== "movetotarget") {
      continue;
    }

    let dist1 = 10000;
    let dist2 = 10000;
    if (mode === "movetoplayer") {
      if (xb1 >= 0 && yb1 >= 0) {
        dist1 = dist(x, y, xb1, yb1);
      }
      if (gameInfo.twoBlue && xb2 >= 0 && yb2 >= 0) {
        dist2 = dist(x, y, xb2, yb2);
      }
      if (dist1 > range && dist2 > range) {
        continue;
      }
    }
    targetX = -1;
    targetY = -1;
    if (mode === "movetoplayer") {
      if (dist1 <= range && dist1 < dist2) {
        targetX = xb1;
        targetY = yb1;
      } else if (dist2 <= range) {
        targetX = xb2;
        targetY = yb2;
      }
    }
    if (mode === "movetotarget") {
      targetX = userObject.targetX;
      targetY = userObject.targetY;
    }
    if (targetX < 0 || targetY < 0) {
      continue;
    }
    if ((mode === "movetoplayer") && (dist(x, y, targetX, targetY) <= 1)) {
      continue;
    }
    if ((mode === "movetotarget") && (x === targetX) && (y === targetY)) {
      continue;
    }

    emptyLeft = getGameDataValue(gameData, newX - 1, newY) === 0;
    emptyRight = getGameDataValue(gameData, newX + 1, newY) === 0;
    if (x === targetX) {
      emptyAbove = getGameDataValue(gameData, newX, newY - 1) === 0;
      emptyBelow = getGameDataValue(gameData, newX, newY + 1) === 0;
      emptyBelowRight = getGameDataValue(gameData, newX + 1, newY + 1) === 0;
      emptyAboveRight = getGameDataValue(gameData, newX + 1, newY - 1) === 0;
      if (targetY > y && !emptyBelow && emptyBelowRight && emptyRight) {
        newX++;
      }
      if (targetY < y && !emptyAbove && emptyAboveRight && emptyRight) {
        newX++;
      }
      if (newX === x && emptyLeft) {
        newX--;
      }
    } else {
      if (x < targetX && emptyRight) {
        newX++;
      }
      if (x > targetX && emptyLeft) {
        newX--;
      }
    }
    if (!canFall || swim) {
      emptyAbove = getGameDataValue(gameData, newX, newY - 1) === 0;
      emptyBelow = getGameDataValue(gameData, newX, newY + 1) === 0;
      if (y < targetY && emptyBelow) {
        newY++;
      }
      if (y > targetY && emptyAbove) {
        newY--;
      }
    }

    if ((!canFall || swim || gravityDown) && newX === x && newY === y) {
      emptyAbove = getGameDataValue(gameData, newX, newY - 1) === 0;
      emptyAboveLeft = getGameDataValue(gameData, newX - 1, newY - 1) === 0;
      emptyAboveRight = getGameDataValue(gameData, newX + 1, newY - 1) === 0;
      if (x < targetX && emptyAbove && emptyAboveRight) {
        newX++;
        newY--;
      } else if (x > targetX && emptyAbove && emptyAboveLeft) {
        newX--;
        newY--;
      }
    }
    if ((!canFall || swim || !gravityDown) && newX === x && newY === y) {
      emptyBelow = getGameDataValue(gameData, newX, newY + 1) === 0;
      emptyBelowLeft = getGameDataValue(gameData, newX - 1, newY + 1) === 0;
      emptyBelowRight = getGameDataValue(gameData, newX + 1, newY + 1) === 0;
      if (x < targetX && emptyBelow && emptyBelowRight) {
        newX++;
        newY++;
      } else if (x > targetX && emptyBelow && emptyBelowLeft) {
        newX--;
        newY++;
      }
    }

    if (canJumpHigh && canFall && gravityDown && newX === x && newY === y) {
      emptyAbove = getGameDataValue(gameData, newX, newY - 1) === 0;
      emptyAbove2 = getGameDataValue(gameData, newX, newY - 2) === 0;
      emptyAboveLeft2 = getGameDataValue(gameData, newX - 1, newY - 2) === 0;
      emptyAboveRight2 = getGameDataValue(gameData, newX + 1, newY - 2) === 0;
      if (x < targetX && emptyAbove && emptyAbove2 && emptyAboveRight2) {
        newX++;
        newY -= 2;
      } else if (x > targetX && emptyAbove && emptyAbove2 && emptyAboveLeft2) {
        newX--;
        newY -= 2;
      }
    }
    if (canJumpHigh && canFall && !gravityDown && newX === x && newY === y) {
      emptyBelow = getGameDataValue(gameData, newX, newY + 1) === 0;
      emptyBelow2 = getGameDataValue(gameData, newX, newY + 2) === 0;
      emptyBelowLeft2 = getGameDataValue(gameData, newX - 1, newY + 2) === 0;
      emptyBelowRight2 = getGameDataValue(gameData, newX + 1, newY + 2) === 0;
      if (x < targetX && emptyBelow && emptyBelow2 && emptyBelowRight2) {
        newX++;
        newY += 2;
      } else if (x > targetX && emptyBelow && emptyBelow2 && emptyBelowLeft2) {
        newX--;
        newY += 2;
      }
    }

    empty = getGameDataValue(gameData, newX, newY) === 0;
    if (!empty) {
      continue;
    }
    if (newX !== x || newY !== y) {
      moveObject(gameData, gameInfo, x, y, newX, newY);
    }
  }

  return update;
}

function commonSettings(userObject, preset) {
  if (preset.startsWith("monster")) {
    setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
    userObject.canFall = true;
    userObject.combustible = true;
    userObject.direction = "up";
    userObject.elecDie = true;
    userObject.gameOverMode = "nearactiveside";
    userObject.mode = "movetoplayer";
    userObject.movableByForce = true;
    userObject.shape = 11;
    userObject.spikeDie = true;
    return;
  }
  if (preset.startsWith("spike")) {
    userObject.color1 = "#464646";
    userObject.color2 = "#000000";
    userObject.gameOverMode = "forceonactiveside";
    setArray(userObject.parameters, [70, 0, 0, 0]);
    userObject.shape = 9;
    return;
  }
}

export function presetUserObject(userObject, preset) {
  userObject.color3 = "stone";
  userObject.canFall = false;
  commonSettings(userObject, preset);

  switch (preset) {
    case "stretcherbond1":
      userObject.color1 = "#A64B35";
      userObject.color2 = "#C8BBA5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 1, 1]);
      userObject.shape = 6;
      break;
    case "stretcherbond2":
      userObject.color1 = "#46494B";
      userObject.color2 = "#9B9B95";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 1, 1]);
      userObject.shape = 6;
      break;
    case "stretcherbond3":
      userObject.color1 = "#A64B35";
      userObject.color2 = "#C8BBA5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 18, 1]);
      userObject.shape = 6;
      break;
    case "stretcherbond4":
      userObject.color1 = "#A64B35";
      userObject.color2 = "#C8BBA5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 19, 1]);
      userObject.shape = 6;
      break;
    case "flemishbond1":
      userObject.color1 = "#984B38";
      userObject.color2 = "#BDB3A1";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 2, 1]);
      userObject.shape = 6;
      break;
    case "flemishbond2":
      userObject.color1 = "#984B38";
      userObject.color2 = "#BDB3A1";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 3, 1]);
      userObject.shape = 6;
      break;
    case "englishbond":
      userObject.color1 = "#B66A45";
      userObject.color2 = "#D2C5AD";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 4, 1]);
      userObject.shape = 6;
      break;
    case "headerbond":
      userObject.color1 = "#93604B";
      userObject.color2 = "#B8AA96";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 5, 1]);
      userObject.shape = 6;
      break;
    case "longbricks1":
      userObject.color1 = "#674638";
      userObject.color2 = "#B5A38D";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 6, 1]);
      userObject.shape = 6;
      break;
    case "longbricks2":
      userObject.color1 = "#674638";
      userObject.color2 = "#B5A38D";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 7, 1]);
      userObject.shape = 6;
      break;
    case "monkbond1":
      userObject.color1 = "#E3DCCB";
      userObject.color2 = "#B8B3A8";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 8, 1]);
      userObject.shape = 6;
      break;
    case "monkbond2":
      userObject.color1 = "#E3DCCB";
      userObject.color2 = "#B8B3A8";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 9, 1]);
      userObject.shape = 6;
      break;
    case "blockbond1":
      userObject.color1 = "#C6A77A";
      userObject.color2 = "#D8CEB9";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 10, 1]);
      userObject.shape = 6;
      break;
    case "blockbond2":
      userObject.color1 = "#C6A77A";
      userObject.color2 = "#D8CEB9";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 11, 1]);
      userObject.shape = 6;
      break;
    case "stackbond":
      userObject.color1 = "#713B32";
      userObject.color2 = "#C5B9A5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 10, 1]);
      userObject.shape = 6;
      break;
    case "verticalstackbond":
      userObject.color1 = "#713B32";
      userObject.color2 = "#C5B9A5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 12, 1]);
      userObject.shape = 6;
      break;
    case "stretcherbondquarteroffset":
      userObject.color1 = "#A64B35";
      userObject.color2 = "#C8BBA5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 13, 1]);
      userObject.shape = 6;
      break;
    case "squaretile":
      userObject.color1 = "#858585";
      userObject.color2 = "#C0BDB5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 14, 1]);
      userObject.shape = 6;
      break;
    case "basketweave1":
      userObject.color1 = "#713B32";
      userObject.color2 = "#C5B9A5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 15, 1]);
      userObject.shape = 6;
      break;
    case "basketweave2":
      userObject.color1 = "#713B32";
      userObject.color2 = "#C5B9A5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 16, 1]);
      userObject.shape = 6;
      break;
    case "spanishbond":
      userObject.color1 = "#B65335";
      userObject.color2 = "#D7C5A5";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 17, 1]);
      userObject.shape = 6;
      break;
    case "naturalstones1":
      userObject.color1 = "#BBA58A";
      userObject.color2 = "#9B8B78";
      userObject.direction = "up";
      setArray(userObject.parameters, [30, 30, 1, 5]);
      userObject.shape = 6;
      break;
    case "meander1":
      userObject.color1 = "#173D65";
      userObject.color2 = "#F3E8D0";
      userObject.direction = "up";
      setArray(userObject.parameters, [0, 0, 0, 0]);
      userObject.shape = 8;
      break;
    case "meander2":
      userObject.color1 = "#173D65";
      userObject.color2 = "#F3E8D0";
      userObject.direction = "up";
      setArray(userObject.parameters, [5, 0, 5, 0]);
      userObject.shape = 8;
      break;
    case "meander3":
      userObject.color1 = "#173D65";
      userObject.color2 = "#F3E8D0";
      userObject.direction = "up";
      setArray(userObject.parameters, [8, 0, 0, 0]);
      userObject.shape = 8;
      break;
    case "meander4":
      userObject.color1 = "#173D65";
      userObject.color2 = "#F3E8D0";
      userObject.direction = "up";
      setArray(userObject.parameters, [9, 0, 5, 0]);
      userObject.shape = 8;
      break;
    case "meander5":
      userObject.color1 = "#173D65";
      userObject.color2 = "#F3E8D0";
      userObject.direction = "up";
      setArray(userObject.parameters, [1, 0, 0, 0]);
      userObject.shape = 8;
      break;
    case "meander6":
      userObject.color1 = "#173D65";
      userObject.color2 = "#F3E8D0";
      userObject.direction = "up";
      setArray(userObject.parameters, [6, 0, 5, 0]);
      userObject.shape = 8;
      break;
    case "spike1":
      setArray(userObject.activeSides, ["top"]);
      userObject.direction = "up";
      break;
    case "spike2":
      setArray(userObject.activeSides, ["bottom"]);
      userObject.direction = "down";
      break;
    case "spike3":
      setArray(userObject.activeSides, ["right"]);
      userObject.direction = "right";
      break;
    case "spike4":
      setArray(userObject.activeSides, ["left"]);
      userObject.direction = "left";
      break;
    case "ghost1":
    case "ghost2":
    case "ghost3":
    case "ghost4":
    case "ghost5":
    case "ghost6":
    case "ghost7": {
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.color1 = "#F8F8FF";
      userObject.color2 = "black";
      userObject.direction = "up";
      userObject.gameOverMode = (preset === "ghost6") ? "none" : "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.movableByForce = true;
      userObject.shape = 10;
      const paramList = [[10, 1, 3, 3], [10, 0, 1, 1], [10, 4, 7, 7], [15, 1, 8, 8], [10, 5, 9, 9], [0, 0, 4, 4], [0, 5, 11, 12]];
      let idx = tryParseInt(preset.slice(5), 0) - 1;
      if (idx < 0 || idx >= paramList.length) {
        idx = 0;
      }
      setArray(userObject.parameters, paramList[idx]);
      break;
    }
    case "monster1":
      userObject.color1 = "#78B86A";
      userObject.color2 = "#B7D98B";
      userObject.color3 = "#26352D";
      setArray(userObject.parameters, [0, 0, 50, 0]);
      break;
    case "monster2":
      userObject.color1 = "#438FC2";
      userObject.color2 = "#A9D9E8";
      userObject.color3 = "#173B5A";
      setArray(userObject.parameters, [0, 2, 50, 0]);
      break;
    case "monster3":
      userObject.color1 = "#A6B83F";
      userObject.color2 = "#DDE68B";
      userObject.color3 = "#39451C";
      setArray(userObject.parameters, [2, 19, 40, 0]);
      break;
    case "monster4":
      userObject.color1 = "#9363B5";
      userObject.color2 = "#D5B4E8";
      userObject.color3 = "#392047";
      userObject.gameOverMode = "none";
      setArray(userObject.parameters, [1, 1, 40, 577]);
      break;
    case "monster5":
      userObject.color1 = "#718F55";
      userObject.color2 = "#B6C994";
      userObject.color3 = "#293A25";
      setArray(userObject.parameters, [4, 4, 50, 2]);
      break;
    case "monster6":
      userObject.color1 = "#68757A";
      userObject.color2 = "#C0C9C8";
      userObject.color3 = "#30393C";
      setArray(userObject.parameters, [11, 3, 50, 0]);
      break;
    case "monster7":
      userObject.color1 = "#6F9B52";
      userObject.color2 = "#C9D99A";
      userObject.color3 = "#34452B";
      setArray(userObject.parameters, [0, 2, 50, 37]);
      break;
    case "monster8":
      userObject.color1 = "#8A929C";
      userObject.color2 = "#C9CDD2";
      userObject.color3 = "#303943";
      setArray(userObject.parameters, [15, 18, 50, 37]);
      break;
    case "monster9":
      userObject.color1 = "#B85F79";
      userObject.color2 = "#F2C2C9";
      userObject.color3 = "#59303A";
      setArray(userObject.parameters, [14, 5, 50, 0]);
      break;
    case "monster10":
      userObject.color1 = "#D69B45";
      userObject.color2 = "#F4DDA0";
      userObject.color3 = "#604323";
      setArray(userObject.parameters, [16, 9, 50, 0]);
      break;
    case "monster11":
      userObject.color1 = "#478FC1";
      userObject.color2 = "#A9D4E8";
      userObject.color3 = "#285477";
      setArray(userObject.parameters, [17, 10, 50, 0]);
      break;
    case "monster12":
      userObject.color1 = "#D0B936";
      userObject.color2 = "#F0E39B";
      userObject.color3 = "#75601C";
      setArray(userObject.parameters, [18, 16, 50, 0]);
      break;
    case "monster13":
      userObject.color1 = "#36A99A";
      userObject.color2 = "#A5DFCF";
      userObject.color3 = "#17665F";
      setArray(userObject.parameters, [19, 11, 50, 0]);
      break;
    case "monster14":
      userObject.color1 = "#168ED0";
      userObject.color2 = "#78D8E5";
      userObject.color3 = "#123B64";
      setArray(userObject.parameters, [8, 15, 50, 129]);
      break;
    case "monster15":
      userObject.color1 = "#3F8F68";
      userObject.color2 = "#BFE3A5";
      userObject.color3 = "#1D4938";
      setArray(userObject.parameters, [20, 20, 50, 2368]);
      break;
    case "monster16":
      userObject.color1 = "#B04B3E";
      userObject.color2 = "#EDB7A5";
      userObject.color3 = "#5B2524";
      setArray(userObject.parameters, [22, 22, 50, 2400]);
      break;
    default:
      break;
  }
}

export function userObjectDirections() {
  return ["left", "right", "up", "down"];
}

export const userObjectMaxRange = 50;

export function userObjectModes() {
  return ["static", "movetoplayer", "movetotarget"];
}

export const userObjectShapes = 11;
