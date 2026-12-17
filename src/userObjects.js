import { findElementByCoordinates, getGameDataValue, hasWeightAbove, hasWeightBelow, moveObject } from "./balUtils";
import { drawBricks } from "./bricks.js";
import { drawStone } from "./drawObjects";
import { hasForceLeft, hasForceRight } from "./force.js";
import { globalVars } from "./glob";
import { dist, midPoint } from "./graphicUtils.js";
import { drawMonster } from "./monsters.js";
import { setArray, tryParseInt } from "./utils";

export function checkUserObjects(backData, gameData, gameInfo, gameVars) {
  let gameOver = false;
  let update = false;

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

  // Check game over
  for (let i = 0; i < gameInfo.userObjects.length; i++) {
    let force = false;
    let near = false;
    const userObject = gameInfo.userObjects[i];
    if (userObject.gameOverMode === "none") {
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

function drawNoteOnScore(context, x, y, lineDistance, type, dots, color) {
  const { ctx, yc } = context;

  const pxScale = window.devicePixelRatio || 1;
  const minDrawingWidth = 1 / pxScale;
  const lineWidth = Math.max(lineDistance * 0.267857, minDrawingWidth);

  const rX = lineDistance * 0.643;
  const rY = lineDistance * 0.5;

  const cx = x;
  const cy = y;
  const stemDown = y <= (yc + (0.1 * lineDistance));
  const stemSide = stemDown ? -1 : 1;
  const flagDirection = stemDown ? -1 : 1;

  let headRotation = -0.35;

  if (type === "whole") {
    headRotation = 0;
  }

  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  // ---- Extra lines ----
  const tolerance = lineDistance * 0.25;
  const halfWidth = rX + (lineDistance * 0.4);

  if (lineDistance > 0 && Number.isFinite(cy)) {
    ctx.lineWidth = 1;
    ctx.beginPath();

    if (cy < yc) {
      // Above the score
      for (let position = -6;
        yc + (position * lineDistance * 0.5) >= cy - tolerance;
        position -= 2) {

        const lineY = yc + (position * lineDistance * 0.5);

        ctx.moveTo(cx - halfWidth, lineY);
        ctx.lineTo(cx + halfWidth, lineY);
      }
    } else if (cy > yc) {
      // Below the score
      for (let position = 6;
        yc + (position * lineDistance * 0.5) <= cy + tolerance;
        position += 2) {

        const lineY = yc + (position * lineDistance * 0.5);

        ctx.moveTo(cx - halfWidth, lineY);
        ctx.lineTo(cx + halfWidth, lineY);
      }
    }

    ctx.stroke();
    ctx.lineWidth = lineWidth;
  }

  // ---- Note head ----
  ctx.beginPath();
  ctx.ellipse(cx, cy, rX, rY, headRotation, 0, Math.PI * 2);
  ctx.stroke();

  if ((type !== "whole") && (type !== "half")) {
    ctx.fill();
  }

  // ---- Stem ----
  const sin = Math.sin(headRotation);
  const cos = Math.cos(headRotation);

  const stemOffsetX = Math.hypot(rX * cos, rY * sin);
  const stemOffsetY = ((rX * rX) - (rY * rY)) * sin * cos / stemOffsetX;

  const stemX = cx + (stemSide * stemOffsetX);
  const stemStartY = cy + (stemSide * stemOffsetY);
  const stemEndY = cy + (stemDown ? 3 : -3) * lineDistance;

  if (type !== "whole") {
    ctx.beginPath();
    ctx.moveTo(stemX, stemStartY);
    ctx.lineTo(stemX, stemEndY);
    ctx.stroke();
  }

  // ---- Flags ----
  const flagControlX = stemX + (lineDistance * 1.366071);
  const flagEndX = stemX + (lineDistance * 0.919643);
  let flags = 0;
  if (type === "eighth") flags = 1;
  if (type === "sixteenth") flags = 2;

  for (let i = 0; i < flags; i++) {
    const flagSpacing = Math.max(lineDistance * 0.669643, ctx.lineWidth * 2);
    const offset = i * flagSpacing * flagDirection;

    ctx.beginPath();
    ctx.moveTo(stemX, stemEndY + offset);
    ctx.quadraticCurveTo(
      flagControlX,
      stemEndY + (lineDistance * 0.535714 * flagDirection) + offset,
      flagEndX,
      stemEndY + (lineDistance * 0.982143 * flagDirection) + offset
    );
    ctx.stroke();
  }

  // ---- Dots ----
  if (dots > 0) {
    ctx.beginPath();
    ctx.arc(cx + (rX * 2.15), cy - (rY * 0.15), rY * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  if (dots > 1) {
    ctx.beginPath();
    ctx.arc(
      cx + (rX * 2.15) + (lineDistance * 0.837054),
      cy - (rY * 0.15),
      rY * 0.45,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.restore();
}

function drawTimeSignature(context, x, y, lineDistance, topNumber, bottomNummer, color = "black") {
  const { ctx } = context;

  if (lineDistance <= 0) return;

  const referenceSize = 100;
  const digitHeight = lineDistance * 2.6;

  ctx.save();

  ctx.font = `${referenceSize}px Bravura`;

  const referenceMetrics = ctx.measureText("8");
  const referenceHeight =
    referenceMetrics.actualBoundingBoxAscent +
    referenceMetrics.actualBoundingBoxDescent;

  if (referenceHeight <= 0) {
    ctx.restore();
    return;
  }

  const fontSize = referenceSize * digitHeight / referenceHeight;

  ctx.font = `${fontSize}px Bravura`;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  const staffCenterY = y - (2 * lineDistance);

  function drawNumber(number, centerY) {
    const text = [...String(number)].map(
      digit => String.fromCharCode(0xE080 + Number(digit))
    ).join("");
    const metrics = ctx.measureText(text);

    const offsetX = (metrics.actualBoundingBoxLeft -
      metrics.actualBoundingBoxRight) * 0.5;

    const baselineY = centerY +
      (metrics.actualBoundingBoxAscent -
        metrics.actualBoundingBoxDescent) * 0.5;

    ctx.fillText(text, x + offsetX, baselineY);
  }

  drawNumber(topNumber, staffCenterY - lineDistance);
  drawNumber(bottomNummer, staffCenterY + lineDistance);

  ctx.restore();
}

function drawClef(context, x, y, lineDistance, color, clef) {
  let baselineOffset = 1;
  let symbol = "\uE050";

  switch (clef) {
    case 1:
      // F clef
      baselineOffset = -1;
      symbol = "\uE062";
      break;
    case 2:
      // Percussion clef
      baselineOffset = 0;
      symbol = "\uE069";
      break;
    default:
      // G clef
      baselineOffset = 1;
      symbol = "\uE050";
      break;
  }

  drawMusicGlyph(context, x, y, lineDistance, color, symbol, baselineOffset);
}

function drawGhost(ctx, xmin, ymin, xmax, ymax, parameters, color1, color2) {
  if (!Array.isArray(parameters)) {
    return;
  }

  if (parameters.length !== 4) {
    return;
  }

  const p1 = parameters[0] * 0.01;

  const w = xmax - xmin;
  const h = ymax - ymin;
  const size = Math.min(w, h);

  const xc = (xmin + xmax) * 0.5;
  const yc = (ymin + ymax) * 0.5;

  const ghostWidth = size * 0.5;
  const ghostHeight = size * 0.85;

  const topY = yc - size * 0.455;
  const middleY = topY + (ghostHeight * 0.5);
  const bottomY = topY + ghostHeight;

  const rx = ghostWidth * 0.5;
  const leftX = xc - rx;
  const rightX = xc + rx;

  const shape = parameters[3];
  let bottomWidthFactor = 0.4;
  switch (shape) {
    case 3:
    case 4:
      bottomWidthFactor = 0.65;
      break;
    case 5:
      bottomWidthFactor = 0.5;
      break;
    case 6:
      bottomWidthFactor = 0.1;
      break;
    case 8:
      bottomWidthFactor = 0.55;
      break;
    case 9:
    case 10:
      bottomWidthFactor = 0.6;
      break;
    case 12:
      bottomWidthFactor = 0.1;
      break;
    default:
      break;
  }

  // Sides

  const bottomLeft = xc - (ghostWidth * bottomWidthFactor);
  const bottomRight = xc + (ghostWidth * bottomWidthFactor);

  ctx.beginPath();
  ctx.fillStyle = color1;

  // Top
  let topDeltaHeight = 0;
  let armY = middleY;
  if (shape === 12) {
    topDeltaHeight = (ghostHeight * 0.2);
    armY = middleY - topDeltaHeight;
    const radiusFactor = 0.8;
    const dx = rx * (1 - radiusFactor);
    ctx.moveTo(leftX, armY);
    ctx.quadraticCurveTo(leftX + (0.5 * dx), armY + (ghostHeight * 0.03), leftX + dx, armY);
    ctx.ellipse(xc, middleY - topDeltaHeight, rx * radiusFactor, (ghostHeight * 0.5) - topDeltaHeight, 0, Math.PI, 0, false);
    ctx.quadraticCurveTo(rightX - (0.5 * dx), armY + (ghostHeight * 0.03), rightX, armY);
  } else {
    ctx.ellipse(xc, middleY, rx, (ghostHeight * 0.5), 0, Math.PI, 0, false);
  }


  // Right side
  switch (shape) {
    case 11: {
      const cp1x = rightX;
      const cp1y = ((bottomY - middleY) / 3) + middleY;
      const cp2x = rightX - (size * 0.1);
      const cp2y = (((bottomY - middleY) * 2) / 3) + middleY;
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, xmax - (size * 0.8), bottomY);
      break;
    }
    case 12: {
      const handRight = xmax - (size * 0.05);
      const cp1x = handRight + (size * 0.05);
      const cp1y = armY - (ghostHeight * 0.2);
      const cp2x = rightX + (size * 0.1);
      const cp2y = ((bottomY - armY) / 3) + armY;
      const cp3x = xc + (size * 0.1);
      const cp3y = (((bottomY - armY) * 2) / 3) + armY;
      ctx.quadraticCurveTo(cp1x, cp1y, handRight, armY);
      ctx.bezierCurveTo(cp2x, cp2y, cp3x, cp3y, bottomRight, bottomY);
      break;
    }
    default:
      ctx.quadraticCurveTo(rightX, (middleY + bottomY) / 2, bottomRight, bottomY);
      break;
  }

  // Bottom
  let segments = 3;
  let yp = bottomY + (ghostHeight * 0.1);
  switch (shape) {
    case 1:
    case 4:
    case 5:
      segments = 4;
      break;
    case 2:
    case 3:
    case 6:
      segments = 1;
      yp = bottomY + (ghostHeight * 0.05);
      break;
    case 7:
      yp = bottomY + (ghostHeight * 0.05);
      break;
    case 8:
      segments = 3;
      yp = bottomY + (ghostHeight * 0.05);
      break;
    case 9:
      segments = 5;
      yp = bottomY + (ghostHeight * 0.05);
      break;
    case 10:
      segments = 4;
      yp = bottomY + (ghostHeight * 0.15);
      break;
    case 11:
      segments = 0;
      break;
    case 12:
      segments = 1;
      yp = bottomY + (ghostHeight * 0.05);
      break;
    default:
      break;
  }
  const segmentWidth = (bottomRight - bottomLeft) / segments;

  for (let i = 0; i < segments; i++) {
    const x = bottomRight - segmentWidth * (i + 1);
    const xp = bottomRight - segmentWidth * (i + 0.5);
    ctx.quadraticCurveTo(xp, yp, x, bottomY);
  }

  // Left side
  switch (shape) {
    case 11: {
      const cp1x = leftX + (size * 0.15);
      const cp1y = (((bottomY - middleY) * 2) / 3) + middleY;
      const cp2x = leftX;
      const cp2y = ((bottomY - middleY) / 3) + middleY;
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, leftX, middleY);
      break;
    }
    case 12: {
      const handLeft = xmin + (size * 0.05);
      const cp1x = xc - (size * 0.1);
      const cp1y = (((bottomY - armY) * 2) / 3) + armY;
      const cp2x = leftX - (size * 0.1);
      const cp2y = ((bottomY - armY) / 3) + armY;
      const cp3x = handLeft - (size * 0.05);
      const cp3y = armY - (ghostHeight * 0.2);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, handLeft, armY);
      ctx.quadraticCurveTo(cp3x, cp3y, leftX, armY);
      break;
    }
    default:
      ctx.quadraticCurveTo(leftX, (middleY + bottomY) / 2, leftX, middleY);
      break;
  }

  ctx.closePath();
  if (globalVars.debug) {
    ctx.stroke();
  } else {
    ctx.fill();
    if (shape === 11) {
      ctx.stroke();
    }
  }

  // Eyes

  // Default 0
  let eyeAngleStart = 0;
  let eyeAngleEnd = Math.PI * 2;
  let eyeRotation = p1 * Math.PI;
  let eyeRX = ghostWidth * 0.07;
  let eyeRY = ghostHeight * 0.09;
  let eyeX = ghostWidth * 0.2;
  let eyeY = topY + ghostHeight * 0.3;

  switch (parameters[1]) {
    case 1:
      eyeAngleStart = 0;
      eyeAngleEnd = Math.PI;
      eyeRX = ghostWidth * 0.11;
      eyeX = ghostWidth * 0.17;
      break;
    case 2:
      eyeRX = ghostWidth * 0.10;
      eyeRY = ghostHeight * 0.08;
      break;
    case 3:
      eyeRX = ghostWidth * 0.08;
      eyeRY = ghostHeight * 0.07;
      eyeX = ghostWidth * 0.15;
      break;
    case 4:
      eyeAngleStart = 1.9 * Math.PI;
      eyeAngleEnd = 1.1 * Math.PI;
      eyeRX = ghostWidth * 0.11;
      eyeX = ghostWidth * 0.17;
      break;
    case 5:
      eyeRY = ghostHeight * 0.08;
      eyeX = ghostWidth * 0.17;
      eyeY = topY + ghostHeight * 0.31;
      break;
    case 6:
      eyeRX = ghostWidth * 0.07;
      eyeRY = ghostHeight * 0.06;
      eyeX = ghostWidth * 0.15;
      break;
    default:
      break;
  }

  ctx.beginPath();
  ctx.fillStyle = color2;
  if (parameters[1] === 5) {
    ctx.ellipse(xc - eyeX, eyeY, eyeRX, eyeRY * 1.4, eyeRotation, 0, Math.PI, true);
    ctx.ellipse(xc - eyeX, eyeY, eyeRX, eyeRY * 0.6, eyeRotation, 0, Math.PI, false);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = color2;
    ctx.ellipse(xc + eyeX, eyeY, eyeRX, eyeRY * 1.4, -eyeRotation, 0, Math.PI, true);
    ctx.ellipse(xc + eyeX, eyeY, eyeRX, eyeRY * 0.6, -eyeRotation, 0, Math.PI, false);
    ctx.fill();
  } else {
    ctx.ellipse(xc - eyeX, eyeY, eyeRX, eyeRY, eyeRotation, eyeAngleStart, eyeAngleEnd);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = color2;
    ctx.ellipse(xc + eyeX, eyeY, eyeRX, eyeRY, - eyeRotation, eyeAngleStart, eyeAngleEnd);
    ctx.fill();
  }

  // Mouth
  const mouth = parameters[2];

  // Default 1
  let mouthAngleStart = Math.PI;
  let mouthAngleEnd = 0;
  let mouthRX = ghostWidth * 0.1;
  let mouthRY = ghostHeight * 0.14;
  let mouthY = eyeY + (ghostHeight * 0.22);

  switch (parameters[2]) {
    case 2:
      mouthAngleStart = 0;
      mouthAngleEnd = 2 * Math.PI;
      mouthRX = ghostWidth * 0.08;
      mouthRY = ghostHeight * 0.1;
      mouthY = eyeY + (ghostHeight * 0.18);
      break;
    case 3:
      mouthY = eyeY + (ghostHeight * 0.18);
      break;
    case 4:
      mouthAngleStart = 0;
      mouthAngleEnd = Math.PI;
      mouthRX = ghostWidth * 0.14;
      mouthRY = ghostHeight * 0.08;
      mouthY = eyeY + (ghostHeight * 0.18);
      break;
    case 5:
      mouthY = eyeY + (ghostHeight * 0.25);
      break;
    case 6:
      mouthY = eyeY;
      break;
    case 7:
    case 8:
      mouthY = eyeY + (ghostHeight * 0.2);
      break;
    case 11:
      mouthAngleStart = 0;
      mouthAngleEnd = 2 * Math.PI;
      mouthRX = ghostWidth * 0.07;
      mouthRY = ghostHeight * 0.08;
      mouthY = eyeY + (ghostHeight * 0.15);
      break;
    default:
      break;
  }

  if (mouth > 0) {
    // 0 = no mouth
    ctx.beginPath();
    ctx.fillStyle = color2;
    ctx.strokeStyle = color2;
    switch (mouth) {
      case 1:
      case 2:
      case 4:
      case 11:
        ctx.ellipse(xc, mouthY, mouthRX, mouthRY, 0, mouthAngleStart, mouthAngleEnd, false);
        ctx.fill();
        break;
      case 3: {
        const dx1 = ghostWidth * 0.08;
        const dx2 = ghostWidth * 0.12;
        const dx3 = ghostWidth * 0.1;
        const dy1 = ghostHeight * 0.04;
        const dy2 = ghostHeight * 0.055;
        const dy3 = ghostHeight * 0.03;
        const dy4 = ghostHeight * 0.05;
        ctx.moveTo(xc, mouthY);
        ctx.lineTo(xc + dx1, mouthY - dy1);
        ctx.lineTo(xc + dx1 + dx1, mouthY);
        ctx.lineTo(xc + dx1 + dx1 + dx2, mouthY - dy2);
        ctx.lineTo(xc + dx1 + dx3, mouthY + dy3 + dy4);
        ctx.lineTo(xc + dx1, mouthY + dy4);
        ctx.lineTo(xc, mouthY + dy1 + dy4);
        ctx.lineTo(xc - dx1, mouthY + dy4);
        ctx.lineTo(xc - dx1 - dx3, mouthY + dy3 + dy4);
        ctx.lineTo(xc - dx1 - dx1 - dx2, mouthY - dy2);
        ctx.lineTo(xc - dx1 - dx1, mouthY);
        ctx.lineTo(xc - dx1, mouthY - dy1);
        ctx.fill();
        break;
      }
      case 5: {
        ctx.lineCap = "round";
        ctx.lineWidth = ghostWidth * 0.08;
        ctx.arc(xc, mouthY, ghostWidth * 0.2, 1.1 * Math.PI, 1.9 * Math.PI);
        ctx.stroke();
        break;
      }
      case 6: {
        ctx.lineCap = "round";
        ctx.lineWidth = ghostWidth * 0.08;
        ctx.arc(xc, mouthY, ghostWidth * 0.4, 0.3 * Math.PI, 0.7 * Math.PI);
        ctx.stroke();
        break;
      }
      case 7: {
        const dx1 = ghostWidth * 0.07;
        const dy1 = ghostHeight * 0.03;
        const dy2 = ghostHeight * 0.04;
        const dy3 = ghostHeight * 0.08;

        ctx.moveTo(xc - (dx1 * 4), mouthY - dy1);
        for (let i = -4; i <= 4; i++) {
          ctx.lineTo(xc + (dx1 * i), (mouthY - dy2) + (dy1 * ((i % 2) === 0) ? -dy1 : dy1));
        }
        for (let i = 4; i >= -4; i--) {
          ctx.lineTo(xc + (dx1 * i), (mouthY + dy3) + (dy1 * ((i % 2) === 0) ? dy1 : -dy1));
        }
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 8: {
        const dx1 = ghostWidth * 0.07;
        const dy1 = ghostHeight * 0.02;
        ctx.lineCap = "round";
        ctx.lineWidth = ghostWidth * 0.08;
        for (let i = -3; i <= 3; i++) {
          if (i === -3) {
            ctx.moveTo(xc + (dx1 * i), mouthY + (dy1 * ((i % 2) === 0) ? -dy1 : dy1));
          } else {
            ctx.lineTo(xc + (dx1 * i), mouthY + (dy1 * ((i % 2) === 0) ? -dy1 : dy1));
          }
        }
        ctx.stroke();
        break;
      }
      case 9:
      case 10: {
        const dx1 = ghostWidth * 0.2;
        let dy1 = ghostHeight * 0.04;
        let dy2 = ghostHeight * 0.25;
        let dy3 = ghostHeight * 0.1;
        if (mouth === 10) {
          dy1 = -ghostHeight * 0.1;
          dy2 = -dy2;
          dy3 = -dy3;
        }
        const xp1 = xc;
        const yp1 = (mouthY + dy1) - dy2;
        const xp2 = xc;
        const yp2 = (mouthY + dy1) - dy3;

        ctx.moveTo(xc - dx1, mouthY + dy1);
        ctx.quadraticCurveTo(xp1, yp1, xc + dx1, mouthY + dy1);
        ctx.quadraticCurveTo(xp2, yp2, xc - dx1, mouthY + dy1);
        ctx.fill();
        break;
      }
      default:
        ctx.ellipse(xc, mouthY, mouthRX, mouthRY, 0, mouthAngleStart, mouthAngleEnd, false);
        ctx.fill();
        break;
    }
  }

  ctx.lineCap = "butt";
  ctx.lineWidth = 1;
}

function drawMeander(ctx, xmin, ymin, xmax, ymax, pattern, flip, position) {
  let n = 10;

  switch (pattern) {
    case 2:
    case 4:
      n = 6;
      break;
    case 5:
    case 6:
    case 9:
      n = 20;
      break;
    case 7:
      n = 14;
      break;
    default:
      n = 10;
      break;
  }

  const dx = (xmax - xmin) / n;
  const dy = (ymax - ymin) / n;
  const lineWidth = Math.min(dx, dy);
  let flipH = false;
  let flipV = false;

  function x(n) {
    return flipH ? xmax - (n * dx) : xmin + (n * dx);
  }

  function y(n) {
    return flipV ? ymax - (n * dy) : ymin + (n * dy);
  }

  switch (flip) {
    case 1:
      flipH = true;
      flipV = false;
      break;
    case 2:
      flipH = false;
      flipV = true;
      break;
    case 3:
      flipH = true;
      flipV = true;
      break;
    default:
      flipH = false;
      flipV = false;
      break;
  }

  ctx.save();

  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'miter';

  ctx.beginPath();

  switch (pattern) {
    case 2:
      ctx.moveTo(x(0), y(5));
      ctx.lineTo(x(1), y(5));
      ctx.lineTo(x(1), y(1));
      ctx.lineTo(x(5), y(1));
      ctx.lineTo(x(5), y(3));
      ctx.lineTo(x(3), y(3));
      ctx.lineTo(x(3), y(5));
      ctx.lineTo(x(6), y(5));
      ctx.stroke();
      break;
    case 3:
      ctx.moveTo(x(0), y(1));
      ctx.lineTo(x(10), y(1));
      ctx.moveTo(x(0), y(9));
      ctx.lineTo(x(10), y(9));
      ctx.moveTo(x(0), y(7));
      ctx.lineTo(x(4), y(7));
      ctx.lineTo(x(4), y(5));
      ctx.lineTo(x(1), y(5));
      ctx.lineTo(x(1), y(3));
      ctx.lineTo(x(9), y(3));
      ctx.lineTo(x(9), y(5));
      ctx.lineTo(x(6), y(5));
      ctx.lineTo(x(6), y(7));
      ctx.lineTo(x(10), y(7));
      ctx.stroke();
      break;
    case 4:
      ctx.moveTo(x(0), y(5));
      ctx.lineTo(x(2), y(5));
      ctx.lineTo(x(2), y(3));
      ctx.lineTo(x(1), y(3));
      ctx.lineTo(x(1), y(1));
      ctx.lineTo(x(5), y(1));
      ctx.lineTo(x(5), y(3));
      ctx.lineTo(x(4), y(3));
      ctx.lineTo(x(4), y(5));
      ctx.lineTo(x(6), y(5));
      ctx.stroke();
      break;
    case 5: {
      const d2 = Math.min(10, position);
      for (let i = 0; i < 2; i++) {
        const d1 = i === 0 ? 0 : 10;
        ctx.moveTo(x(10 + d1), y(9 + d2));
        ctx.lineTo(x(3 + d1), y(9 + d2));
        ctx.lineTo(x(3 + d1), y(3 + d2));
        ctx.lineTo(x(7 + d1), y(3 + d2));
        ctx.lineTo(x(7 + d1), y(5 + d2));
        ctx.lineTo(x(5 + d1), y(5 + d2));
        ctx.lineTo(x(5 + d1), y(7 + d2));
        ctx.lineTo(x(9 + d1), y(7 + d2));
        ctx.lineTo(x(9 + d1), y(1 + d2));
        ctx.lineTo(x(1 + d1), y(1 + d2));
        ctx.lineTo(x(1 + d1), y(1 + d2));
        ctx.lineTo(x(1 + d1), y(9 + d2));
        ctx.lineTo(x(0 + d1), y(9 + d2));
      }
      ctx.stroke();
      break;
    }
    case 1:
    case 6: {
      const d2 = (pattern === 1) ? 0 : Math.min(10, position);
      const n = (pattern === 1) ? 1 : 2;

      ctx.moveTo(x(0), y(1 + d2));
      ctx.lineTo(x(10 * n), y(1 + d2));
      ctx.moveTo(x(0), y(9 + d2));
      ctx.lineTo(x(10 * n), y(9 + d2));

      for (let i = 0; i < n; i++) {
        const d1 = i === 0 ? 0 : 10;
        ctx.moveTo(x(0 + d1), y(7 + d2));
        ctx.lineTo(x(1 + d1), y(7 + d2));
        ctx.lineTo(x(1 + d1), y(3 + d2));
        ctx.lineTo(x(4 + d1), y(3 + d2));
        ctx.lineTo(x(4 + d1), y(5 + d2));
        ctx.lineTo(x(3 + d1), y(5 + d2));
        ctx.lineTo(x(3 + d1), y(7 + d2));
        ctx.lineTo(x(6 + d1), y(7 + d2));
        ctx.lineTo(x(6 + d1), y(3 + d2));
        ctx.lineTo(x(9 + d1), y(3 + d2));
        ctx.lineTo(x(9 + d1), y(5 + d2));
        ctx.lineTo(x(8 + d1), y(5 + d2));
        ctx.lineTo(x(8 + d1), y(7 + d2));
        ctx.lineTo(x(10 + d1), y(7 + d2));
      }
      ctx.stroke();
      break;
    }
    case 7:
      ctx.moveTo(x(2.5), y(3));
      ctx.lineTo(x(5), y(3));
      ctx.lineTo(x(5), y(5));
      ctx.lineTo(x(1), y(5));
      ctx.lineTo(x(1), y(1));
      ctx.lineTo(x(7), y(1));
      ctx.lineTo(x(7), y(13));
      ctx.lineTo(x(13), y(13));
      ctx.lineTo(x(13), y(9));
      ctx.lineTo(x(9), y(9));
      ctx.lineTo(x(9), y(11));
      ctx.lineTo(x(11.5), y(11));
      ctx.moveTo(x(3), y(11.5));
      ctx.lineTo(x(3), y(9));
      ctx.lineTo(x(5), y(9));
      ctx.lineTo(x(5), y(13));
      ctx.lineTo(x(1), y(13));
      ctx.lineTo(x(1), y(7));
      ctx.lineTo(x(13), y(7));
      ctx.lineTo(x(13), y(1));
      ctx.lineTo(x(9), y(1));
      ctx.lineTo(x(9), y(5));
      ctx.lineTo(x(11), y(5));
      ctx.lineTo(x(11), y(2.5));
      ctx.stroke();
      break;
    case 8:
    case 9: {
      const d2 = (pattern === 8) ? 0 : Math.min(10, position);
      for (let i = 0; i < (pattern - 7); i++) {
        const d1 = i === 0 ? 0 : 10;
        ctx.moveTo(x(0 + d1), y(1 + d2));
        ctx.lineTo(x(1 + d1), y(1 + d2));
        ctx.lineTo(x(1 + d1), y(7 + d2));
        ctx.lineTo(x(5 + d1), y(7 + d2));
        ctx.lineTo(x(5 + d1), y(3 + d2));
        ctx.lineTo(x(9 + d1), y(3 + d2));
        ctx.lineTo(x(9 + d1), y(9 + d2));
        ctx.lineTo(x(10 + d1), y(9 + d2));
        ctx.moveTo(x(0 + d1), y(9 + d2));
        ctx.lineTo(x(7 + d1), y(9 + d2));
        ctx.lineTo(x(7 + d1), y(5 + d2));
        ctx.lineTo(x(3 + d1), y(5 + d2));
        ctx.lineTo(x(3 + d1), y(1 + d2));
        ctx.lineTo(x(10 + d1), y(1 + d2));
      }
      ctx.stroke();
      break;
    }
    default:
      ctx.moveTo(x(10), y(9));
      ctx.lineTo(x(3), y(9));
      ctx.lineTo(x(3), y(3));
      ctx.lineTo(x(7), y(3));
      ctx.lineTo(x(7), y(5));
      ctx.lineTo(x(5), y(5));
      ctx.lineTo(x(5), y(7));
      ctx.lineTo(x(9), y(7));
      ctx.lineTo(x(9), y(1));
      ctx.lineTo(x(1), y(1));
      ctx.lineTo(x(1), y(1));
      ctx.lineTo(x(1), y(9));
      ctx.lineTo(x(0), y(9));
      ctx.stroke();
      break;
  }

  ctx.restore();
}

function drawMusicGlyph(context, x, y, lineDistance, color, symbol, baselineOffset = 0) {
  if (!globalVars.bravuraLoaded || lineDistance <= 0) return;

  const { ctx } = context;

  ctx.save();

  ctx.font = `${lineDistance * 4}px Bravura`;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  ctx.fillText(symbol, x, y + baselineOffset * lineDistance);

  ctx.restore();
}

export function drawUserObject(context, x, y, preset = null) {
  const { ctx, gameInfo, w1, w2, xmin, xmax, ymin, ymax } = context;
  let background = false;
  let color1 = "stone";
  let color2 = "stone";
  let color3 = "stone";
  let direction = 0;
  let idx = -1;
  let path = null;
  let parameters = [50, 50, 50, 50];
  let ready = false;
  let rotation = 0;
  let shape = 1;
  let stone = false;

  const x1 = Math.round(xmin - 0.5);
  const y1 = Math.round(ymin - 0.5);
  const x2 = Math.round(xmax + 0.5);
  const y2 = Math.round(ymax + 0.5);

  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;

  if (preset !== null) {
    color1 = preset.color1;
    color2 = preset.color2;
    color3 = preset.color3;
    direction = preset.direction;
    setArray(parameters, preset.parameters);
    shape = preset.shape;
  } else {
    idx = findElementByCoordinates(x, y, gameInfo.userObjects);
    if (idx >= 0) {
      const userObject = gameInfo.userObjects[idx];
      color1 = userObject.color1;
      color2 = userObject.color2;
      color3 = userObject.color3;
      direction = userObject.direction;
      setArray(parameters, userObject.parameters);
      shape = userObject.shape;
    }
  }

  if (color1.toLowerCase() === "stone") {
    color1 = "#464646";
    stone = true;
  }

  if (color2.toLowerCase() === "stone") {
    color2 = "#464646";
  }

  if (color3.toLowerCase() === "stone") {
    color3 = "#464646";
  }

  if (shape === 7) {
    stone = false;
    if (color1 === color2) {
      color1 = "black";
      color2 = "white";
    }
  }

  if (parameters.length !== 4) {
    setArray(parameters, [50, 50, 50, 50]);
  }
  const p1 = parameters[0] * 0.01;
  const p2 = parameters[1] * 0.01;
  const p3 = parameters[2] * 0.01;
  const p4 = parameters[3] * 0.01;

  switch (direction) {
    case "down":
      rotation = 2;
      break;
    case "left":
      rotation = 3;
      break;
    case "right":
      rotation = 1;
      break;
    case "up":
      rotation = 0;
      break;
    default:
      rotation = 0;
      break;
  }

  if (shape === 6 || shape === 7 || shape === 8) {
    background = true;
  }

  if (background) {
    ctx.fillStyle = color2;
    ctx.fillRect(x1, y1, w1, w2);
  }

  ctx.save();

  ctx.translate(cx, cy);
  ctx.rotate(rotation * Math.PI / 2);
  ctx.translate(-cx, -cy);

  if (shape !== 6 && shape !== 7 && shape !== 8) {
    path = new Path2D();
  }

  ctx.lineWidth = 1;
  if (stone) {
    ctx.fillStyle = "white";
    ctx.strokeStyle = "white";
  } else {
    ctx.fillStyle = color1;
    ctx.strokeStyle = color1;
  }

  const objectContext = {
    get cx() { return cx; },
    get cy() { return cy; },
    get parameters() { return parameters; },
    get p1() { return p1; },
    get p2() { return p2; },
    get x1() { return x1; },
    get x2() { return x2; },
    get y1() { return y1; },
    get y2() { return y2; },
  };

  switch (shape) {
    case 2:
      path.moveTo(x1 + (w1 * 0.5 * p1), y1 + (w2 * 0.25 * p3));
      path.lineTo(cx + (w1 * 0.5 * p1), y1 + (w2 * 0.25 * p3));
      path.lineTo(cx + (w1 * 0.5 * p2), y2 - (w2 * 0.25 * p4));
      path.lineTo(x1 + (w1 * 0.5 * p2), y2 - (w2 * 0.25 * p4));
      path.closePath();
      break;
    case 3:
      path.moveTo(x1 + (w1 * 0.5 * p1), y1 + (w2 * 0.25 * p3));
      path.lineTo(x2 - (w1 * 0.5 * p1), y1 + (w2 * 0.25 * p3));
      path.lineTo(x2, cy);
      path.lineTo(x2 - (w1 * 0.5 * p2), y2 - (w2 * 0.25 * p4));
      path.lineTo(x1 + (w1 * 0.5 * p2), y2 - (w2 * 0.25 * p4));
      path.lineTo(x1, cy);
      path.closePath();
      break;
    case 4: {
      const radius = Math.min(w1 * 0.5, w2 / Math.sqrt(3));
      const halfWidth = radius * Math.max(0.1, Math.min(1, p1));
      const halfHeight = radius * Math.sqrt(3) * 0.5 * Math.max(0.1, Math.min(1, p2));
      const freeSpaceX = w1 - halfWidth * 2;
      const freeSpaceY = w2 - halfHeight * 2;
      const polygonCx = x1 + halfWidth + freeSpaceX * Math.max(0, Math.min(1, p3));
      const polygonCy = y1 + halfHeight + freeSpaceY * (1 - Math.max(0, Math.min(1, p4)));
      path.moveTo(polygonCx - halfWidth * 0.5, polygonCy - halfHeight);
      path.lineTo(polygonCx + halfWidth * 0.5, polygonCy - halfHeight);
      path.lineTo(polygonCx + halfWidth, polygonCy);
      path.lineTo(polygonCx + halfWidth * 0.5, polygonCy + halfHeight);
      path.lineTo(polygonCx - halfWidth * 0.5, polygonCy + halfHeight);
      path.lineTo(polygonCx - halfWidth, polygonCy);
      break;
    }
    case 5:
      path.moveTo(x1 + (w1 * p1), y1);
      path.lineTo(x2, y1 + (w2 * p2));
      path.lineTo(x2 - (w1 * p3), y2);
      path.lineTo(x1, y2 - (w1 * p4));
      path.closePath();
      break;
    case 6:
      drawBricks(context, objectContext);
      ready = true;
      break;
    case 7: {
      const lineDist = w2 / 10;
      let bottomNumber = 0;
      let noteX = cx;
      let noteY = cy;
      let topNumber = 0;

      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(x1, cy + (i * lineDist));
        ctx.lineTo(x2, cy + (i * lineDist));
        ctx.stroke();
      }

      // parameters[0] = 8; // 9 = B
      // parameters[1] = 3 + 8 + 16;
      // parameters[2] = 8; // 9 = B
      // parameters[3] = 4 + 8 + 16;
      const position1 = -Math.max(-8, Math.min(8, parameters[0] - 9));
      const noteInfo1 = numberToNoteSymbol(parameters[1]);
      const position2 = -Math.max(-8, Math.min(8, parameters[2] - 9));
      const noteInfo2 = numberToNoteSymbol(parameters[3]);

      switch (parameters[0]) {
        case 20:
        case 21:
        case 22:
          drawClef(context, x1 + (w1 * 0.1), cy, lineDist, color1, parameters[0] - 20);
          topNumber = parameters[1] & 31;
          bottomNumber = 4;
          if ((parameters[1] & 32) > 0) {
            bottomNumber = 8;
          }
          if (topNumber > 0 && bottomNumber > 0) {
            drawTimeSignature(context, cx + (w1 * 0.2), cy + (2 * lineDist), lineDist, topNumber, bottomNumber, color1);
          }
          break;
        default:
          if (parameters[0] > 0 && noteInfo1.value !== "") {
            noteX = cx - (w1 * 0.3);
            noteY = cy + (position1 * lineDist * 0.5);
            drawNoteOnScore(context, noteX, noteY, lineDist, noteInfo1.value, noteInfo1.dots, color1);
          }
          if (parameters[2] > 0 && noteInfo2.value !== "") {
            noteX = cx + (w1 * 0.1);
            noteY = cy + (position2 * lineDist * 0.5);
            drawNoteOnScore(context, noteX, noteY, lineDist, noteInfo2.value, noteInfo2.dots, color1);
          }
          break;
      }

      ready = true;
      break;
    }
    case 8:
      drawMeander(ctx, x1, y1, x2, y2, parameters[0], parameters[1], parameters[2]);
      ready = true;
      break;
    case 9: {
      const curveBend = 0.25 * p1 * (1 - (p2 * 0.5));
      const dx = 0.25 * w1 * p2;
      const pt1 = { x: x1 + dx, y: y2 };
      const pt2 = { x: cx, y: y1 };
      const pt3 = { x: x2 - dx, y: y2 };
      path.moveTo(pt1.x, pt1.y);
      const cp1 = midPoint(pt1, pt2);
      cp1.x += (pt1.y - pt2.y) * curveBend;
      cp1.y += (pt2.x - pt1.x) * curveBend;
      path.quadraticCurveTo(cp1.x, cp1.y, pt2.x, pt2.y);
      // Mirror cp1 around the vertical center line
      const cp2 = { x: (2 * pt2.x) - cp1.x, y: cp1.y };
      path.quadraticCurveTo(cp2.x, cp2.y, pt3.x, pt3.y);
      path.closePath();
      break;
    }
    case 10:
      drawGhost(ctx, x1, y1, x2, y2, parameters, color1, color2);
      ready = true;
      break;
    case 11:
      drawMonster(ctx, x1, y1, x2, y2, parameters, color1, color2, color3);
      ready = true;
      break;
    default:
      // 1
      path.moveTo(x1, cy);
      path.arcTo(x1, y1, cx, y1, w1 * 0.5 * p1);
      path.arcTo(x2, y1, x2, cy, w1 * 0.5 * p2);
      path.arcTo(x2, y2, cx, y2, w1 * 0.5 * p3);
      path.arcTo(x1, y2, x1, cy, w1 * 0.5 * p4);
      path.closePath();
      break;
  }

  if (!ready && (path !== null)) {
    if (stone) {
      ctx.clip(path);
    } else {
      ctx.fill(path);
      ctx.stroke(path);
    }
  }

  ctx.translate(cx, cy);
  ctx.rotate(-rotation * Math.PI / 2);
  ctx.translate(-cx, -cy);

  if (stone && !ready) {
    drawStone(context, x, y);
  }

  ctx.restore();
}

export function gameOverModes() {
  return ["forceonactiveside", "forcetoolongonactiveside", "nearactiveside", "none", "toolongnearactiveside"];
}

export function moveUserObject(gameData, gameInfo, gameVars) {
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
    const xb1 = gameInfo.blueBall1.x;
    const yb1 = gameInfo.blueBall1.y;
    const xb2 = gameInfo.blueBall2.x;
    const yb2 = gameInfo.blueBall2.y;
    let targetX = -1;
    let targetY = -1;
    let newX = x;
    let newY = y;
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
    if (!canFall) {
      emptyAbove = getGameDataValue(gameData, newX, newY - 1) === 0;
      emptyBelow = getGameDataValue(gameData, newX, newY + 1) === 0;
      if (y < targetY && emptyBelow) {
        newY++;
      }
      if (y > targetY && emptyAbove) {
        newY--;
      }
    }

    if ((!canFall || gravityDown) && newX === x && newY === y) {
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
    if ((!canFall || !gravityDown) && newX === x && newY === y) {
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

    if (canJumpHigh && (!canFall || gravityDown) && newX === x && newY === y) {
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
    if (canJumpHigh && (!canFall || !gravityDown) && newX === x && newY === y) {
      emptyBelow = getGameDataValue(gameData, newX, newY + 1) === 0;
      emptyBelow2 = getGameDataValue(gameData, newX, newY + 2) === 0;
      emptyBelowLeft2 = getGameDataValue(gameData, newX - 1, newY + 2) === 0;
      emptyBelowRight2 = getGameDataValue(gameData, newX + 1, newY + 2) === 0;
      if (x < targetX && emptyBelow && emptyBelow2 && emptyBelowRight2) {
        newX++;
        newY +=2;
      } else if (x > targetX && emptyBelow && emptyBelow2 && emptyBelowLeft2) {
        newX--;
        newY +=2;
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

export function numberToNoteSymbol(n) {
  const v = n & 7;
  const value = ["whole", "half", "quarter", "eighth", "sixteenth", "", "", ""][v];
  let dots = 0;
  if ((n & 8) > 0) {
    dots = 1;
  }
  if ((n & 16) > 0) {
    dots = 2;
  }
  const rest = ((n & 32) > 0)
  return { value, dots, rest };
}

export function presetUserObject(userObject, preset) {
  userObject.color3 = "stone";
  userObject.canFall = false;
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
      userObject.color1 = "#464646";
      userObject.color2 = "#000000";
      userObject.direction = "up";
      userObject.gameOverMode = "forceonactiveside";
      setArray(userObject.parameters, [70, 0, 0, 0]);
      userObject.shape = 9;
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
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#78B86A";
      userObject.color2 = "#B7D98B";
      userObject.color3 = "#26352D";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [0, 0, 50, 0]);
      break;
    case "monster2":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#438FC2";
      userObject.color2 = "#A9D9E8";
      userObject.color3 = "#173B5A";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [0, 2, 50, 0]);
      break;
    case "monster3":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#A6B83F";
      userObject.color2 = "#DDE68B";
      userObject.color3 = "#39451C";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [2, 3, 40, 0]);
      break;
    case "monster4":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#9363B5";
      userObject.color2 = "#D5B4E8";
      userObject.color3 = "#392047";
      userObject.direction = "up";
      userObject.gameOverMode = "none";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [1, 1, 40, 0]);
      break;
    case "monster5":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#718F55";
      userObject.color2 = "#B6C994";
      userObject.color3 = "#293A25";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [4, 4, 50, 2]);
      break;
    case "monster6":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#68757A";
      userObject.color2 = "#C0C9C8";
      userObject.color3 = "#30393C";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [11, 3, 50, 0]);
      break;
    case "monster7":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#6F9B52";
      userObject.color2 = "#C9D99A";
      userObject.color3 = "#34452B";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [0, 2, 50, 37]);
      break;
    case "monster8":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#8A929C";
      userObject.color2 = "#C9CDD2";
      userObject.color3 = "#303943";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [15, 8, 50, 36]);
      break;
    case "monster9":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#B85F79";
      userObject.color2 = "#F2C2C9";
      userObject.color3 = "#59303A";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [14, 5, 50, 0]);
      break;
    case "monster10":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#D69B45";
      userObject.color2 = "#F4DDA0";
      userObject.color3 = "#604323";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [16, 9, 50, 0]);
      break;
    case "monster11":
      setArray(userObject.activeSides, ["bottom", "left", "right", "top"]);
      userObject.canFall = true;
      userObject.color1 = "#478FC1";
      userObject.color2 = "#A9D4E8";
      userObject.color3 = "#285477";
      userObject.direction = "up";
      userObject.gameOverMode = "nearactiveside";
      userObject.mode = "movetoplayer";
      userObject.shape = 11;
      setArray(userObject.parameters, [17, 10, 50, 0]);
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
