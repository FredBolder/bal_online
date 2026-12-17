import { removeObject } from "./addRemoveObject.js";
import { answerBallModes } from "./answerBalls.js";
import { changeShape, charToNumber, findElementByCoordinates } from "./balUtils.js";
import { checkColor } from "./changers.js";
import { conveyorBeltModes } from "./conveyorBelts.js";
import { detectorMaxRange, detectorModes, detectorTargets } from "./detectors.js";
import { disappearingStoneModes } from "./disappearingStones.js";
import { displayModes } from "./display.js";
import { electricityModes } from "./electricity.js";
import { flamethrowerMaxRange, flamethrowerModes } from "./flamethrowers.js";
import { globalVars } from "./glob.js";
import { lockedDoorColors } from "./lockedDoors.js";
import { moverDirections, moverModes } from "./movers.js";
import { instruments } from "./music.js";
import { changeMusicBoxProperty, musicBoxModes } from "./musicBoxes.js";
import { pistonModes } from "./pistons.js";
import { solvedLevels } from "./progress.js";
import { setProp } from "./props.js";
import { pusherModes } from "./pushers.js";
import { seaAnemonesPalettes, seaAnemonesShapes } from "./seaAnemone.js";
import { maxStonePatterns } from "./stonePatterns.js";
import { deleteIfPurpleTeleport, getPurpleTeleportColor } from "./teleports.js";
import { tropicalFishFinVariations, tropicalFishShapes, tropicalFishPalettes, tropicalFishStripes, tropicalFishTails, tropicalFishTailStripes } from "./tropicalFish.js";
import { gameOverModes, userObjectDirections, userObjectMaxRange, userObjectModes, userObjectShapes } from "./userObjects.js";
import { randomInt, setArray, tryParseInt } from "./utils.js";

export const series1Start = 200;
export const series1End = 224;
export const series2Start = 300;
export const series2End = 328;
export const series3Start = 400;
export const series3End = 426;
export const seriesSmallStart = 750;
export const seriesSmallEnd = 764;
export const seriesExtremeStart = 901;
export const seriesExtremeEnd = 906;
export const seriesChroniaPollaStart = 990;
export const seriesChroniaPollaEnd = 995;
export const seriesSecretStart = 2000;
export const seriesSecretEnd = 2016;
export const seriesEasy1Start = 3000;
export const seriesEasy1End = 3022;
export const hiddenMiniSeries1Start = 3100;
export const hiddenMiniSeries1End = 3107;
export const seriesMusic1Start = 3200;
export const seriesMusic1End = 3207;
// Extra
export const series4Start = 700;
export const series4End = 749;
export const series5Start = 3300;
export const series5End = 3323;
export const series6Start = 5000;
export const series6End = 5028;
export const seriesEasy2Start = 6000;
export const seriesEasy2End = 6022;
export const seriesMusic2Start = 6200;
export const seriesMusic2End = 6209;
export const seriesMathStart = 6250;
export const seriesMathEnd = 6254;
export const seriesLanguageStart = 6300;
export const seriesLanguageEnd = 6304;
export const seriesFishStart = 6350;
export const seriesFishEnd = 6367;
export const seriesProgrammingStart = 6400;
export const seriesProgrammingEnd = 6402;
export const seriesAnnoyingStart = 6450;
export const seriesAnnoyingEnd = 6472;
export const seriesPatternsStart = 6500;
export const seriesPatternsEnd = 6501;
export const seriesGhostsStart = 6550;
export const seriesGhostsEnd = 6554;

export function addSolvedLevels(levelStr) {
  let level = -1;
  let levelStart = -1;
  let levelEnd = -1;
  const list = levelStr.split(",");
  let pFirst = -1;
  let pLast = -1;
  let remove = false;
  let s = "";
  for (let i = 0; i < list.length; i++) {
    s = list[i].trim();
    remove = false;
    pFirst = s.indexOf("-");
    if (pFirst >= 0) {
      pLast = s.lastIndexOf("-");
      if (pFirst === pLast) {
        levelStart = tryParseInt(s.slice(0, pFirst).trim(), -1);
        levelEnd = tryParseInt(s.slice(pFirst + 1).trim(), -1);
        if ((levelStart !== -1) && (levelEnd !== -1) && (levelEnd >= levelStart)) {
          for (let j = levelStart; j <= levelEnd; j++) {
            level = j;
            if ((level !== -1) && getAllLevels().includes(level) && !solvedLevels.includes(level)) {
              solvedLevels.push(level);
            }
          }
        }
      }
    } else {
      if (s.startsWith("!")) {
        remove = true;
        s = s.slice(1).trim();
      }
      level = tryParseInt(s, -1);
      if (remove) {
        if (solvedLevels.includes(level)) {
          solvedLevels.splice(0, solvedLevels.length,
            ...solvedLevels.filter(el => (el !== level))
          );
        }
      } else {
        if ((level !== -1) && getAllLevels().includes(level) && !solvedLevels.includes(level)) {
          solvedLevels.push(level);
        }
      }
    }
  }
}

export function checkLevel(data, settings) {
  let checkSettingsResult = "";
  let differentLength = false;
  let foundFishFood = false;
  let foundGravityChanger = false;
  let foundLava = false;
  let foundWater = false;
  let group = -1;
  let groups = [];
  let idx = -1;
  let msg = "";
  let nBlueBalls = 0;
  let nDetonators = 0;
  let nGameRotator = 0;
  let nPurpleSelfDestructingTeleports = [];
  let nSmallBlueBalls = 0;
  let nSmallGreenBalls = 0;
  let nSelfDestructingTeleports = [];
  let nTeleports = [];
  let nTravelgates = 0;
  let p1 = -1;
  let target = "";
  let validXY = false;
  let x = -1;
  let y = -1;

  for (let i = 0; i < 32; i++) {
    nPurpleSelfDestructingTeleports.push(0);
    nSelfDestructingTeleports.push(0);
    nTeleports.push(0);
  }
  // Read the groups and the target to be able to test more
  for (let i = 0; i < settings.length; i++) {
    const setting = settings[i];
    p1 = setting.indexOf(":");
    if (p1 >= 0) {
      const name = setting.slice(0, p1).toLowerCase().trim();
      const values = setting.slice(p1 + 1).split(",").map(value => value.trim());
      if (values.length >= 2) {
        x = tryParseInt(values[0], -1);
        y = tryParseInt(values[1], -1);
        validXY = ((x >= 0) && (y >= 0) && (x < data[0].length) && (y < data.length));
      }
      if ((name === "$group") && validXY && (values.length === 3)) {
        group = tryParseInt(values[2], -1);
        if ((group >= 1) && (group <= 32)) {
          groups.push({ x, y, group });
        }
      }
      if ((name === "$target") && validXY && (values.length === 3)) {
        target = values[2].toLowerCase();
        if ((target === "gravitydown") || (target === "gravityup")) {
          foundGravityChanger = true;
        }
      }
    }
  }
  if (groups.length > 1) {
    // In case of duplicates, the last is used
    groups.reverse();
  }

  // Check Data
  if (data.length > 0) {
    for (let i = 0; i < data.length; i++) {
      const line = data[i];
      if (line.length !== data[0].length) {
        differentLength = true;
      }
      for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        if (charToNumber(ch) === -1) {
          msg += `There is an invalid character (${ch}) in the data.\n`;
        }
        switch (ch) {
          case "2":
            nBlueBalls++;
            break;
          case "b":
            nDetonators++;
            break;
          case "Ӎ":
          case "ӎ":
            foundFishFood = true;
            break;
          case "Є":
          case "З":
            foundGravityChanger = true;
            break;
          case "V":
            foundLava = true;
            break;
          case "Π":
            idx = findElementByCoordinates(j, i, groups);
            group = (idx >= 0) ? groups[idx].group - 1 : 0;
            nPurpleSelfDestructingTeleports[group]++;
            break;
          case "%":
            nSmallBlueBalls++;
            break;
          case "3":
            nSmallGreenBalls++;
            break;
          case "τ":
            idx = findElementByCoordinates(j, i, groups);
            group = (idx >= 0) ? groups[idx].group - 1 : 0;
            nSelfDestructingTeleports[group]++;
            break;
          case "T":
            idx = findElementByCoordinates(j, i, groups);
            group = (idx >= 0) ? groups[idx].group - 1 : 0;
            nTeleports[group]++;
            break;
          case "g":
            nTravelgates++;
            break;
          case "W":
          case "w":
          case "ς":
          case "σ":
          case "f":
            foundWater = true;
            break;
          default:
            break;
        }
      }
    }
    if (differentLength) {
      msg += "Every data line must have the same length.\n";
    }
    if (nBlueBalls < 1) {
      msg += "There is no blue ball (player).\n";
    }
    if (nBlueBalls > 2) {
      msg += "There can be no more than two blue balls (players).\n";
    }
    if (nDetonators > 1) {
      msg += "There can be only one detonator.\n";
    }
    if ((nGameRotator > 0) && (data.length !== data[0].length)) {
      msg += "There can only be a game rotator when the number of columns is the same as the number of rows.\n";
    }
    if (foundGravityChanger && (foundWater || foundLava || foundFishFood)) {
      msg += "There can be no gravity changer in a level with fish food, lava or water.\n";
    }
    if ((nSmallBlueBalls > 0) && (nTravelgates > 0)) {
      msg += "When there is a travel gate, there can not be a small blue ball.\n";
    }
    if (nSmallGreenBalls < 1) {
      msg += "There is no small green ball.\n";
    }
    for (let i = 0; i < nTeleports.length; i++) {
      if ((nTeleports[i] !== 0) && (nTeleports[i] !== 2)) {
        msg += `There is an invalid number of teleports in group ${i + 1}.\n`;
      }
    }
    for (let i = 0; i < nSelfDestructingTeleports.length; i++) {
      if ((nSelfDestructingTeleports[i] !== 0) && (nSelfDestructingTeleports[i] !== 2)) {
        msg += `There is an invalid number of self-destructing teleports in group ${i + 1}.\n`;
      }
    }
    for (let i = 0; i < nPurpleSelfDestructingTeleports.length; i++) {
      if ((nPurpleSelfDestructingTeleports[i] !== 0) && (nPurpleSelfDestructingTeleports[i] !== 2)) {
        msg += `There is an invalid number of purple self-destructing teleports in group ${i + 1}.\n`;
      }
    }
    if (nTravelgates > 1) {
      msg += "There can be only one travel gate.\n";
    }
  } else {
    msg += "The level is empty.\n";
  }

  // Check Settings
  checkSettingsResult = checkSettings(data, settings);
  msg += checkSettingsResult;

  return msg;
}

export function checkSettings(data, settings) {
  // This function works with code 1 and code 2, so data with characters and data with numbers

  // For $answer, $condition, $hint, $message, $question, $startlevelmessage, $text and $value 
  // there can be a comma in the text and
  // $notes, $addnotes and $activesides have a variable number of parameters.
  const settingsInfo = [
    { name: "$activesides", params: 0, xy: true, yesno: -1 },
    { name: "$addnotes", params: 0, xy: true, yesno: -1 },
    { name: "$answer", params: 0, xy: true, yesno: -1 },
    { name: "$answerballmode", params: 3, xy: true, yesno: -1 },
    { name: "$background", params: 5, xy: true, yesno: -1 },
    { name: "$bgcolor", params: 5, xy: true, yesno: -1 },
    { name: "$canfall", params: 3, xy: true, yesno: 2 },
    { name: "$canjumphigh", params: 3, xy: true, yesno: 2 },
    { name: "$changer", params: 5, xy: true, yesno: 2 },
    { name: "$color", params: 2, xy: false, yesno: -1 },
    { name: "$color1", params: 0, xy: true, yesno: -1 },
    { name: "$color2", params: 0, xy: true, yesno: -1 },
    { name: "$color3", params: 0, xy: true, yesno: -1 },
    { name: "$combustible", params: 3, xy: true, yesno: 2 },
    { name: "$condition", params: 0, xy: true, yesno: -1 },
    { name: "$conveyorbeltmode", params: 3, xy: true, yesno: -1 },
    { name: "$darkpercentage", params: 1, xy: false, yesno: -1 },
    { name: "$delifnearsameid", params: 3, xy: true, yesno: 2 },
    { name: "$detectormode", params: 3, xy: true, yesno: -1 },
    { name: "$direction", params: 3, xy: true, yesno: -1 },
    { name: "$disappearingstonemode", params: 3, xy: true, yesno: -1 },
    { name: "$display", params: 3, xy: true, yesno: -1 },
    { name: "$displaysize", params: 2, xy: false, yesno: -1 },
    { name: "$electricitymode", params: 1, xy: false, yesno: -1 },
    { name: "$event", params: 0, xy: true, yesno: -1 },
    { name: "$extra", params: 1, xy: false, yesno: -1 },
    { name: "$eyeoffsetx", params: 3, xy: true, yesno: -1 },
    { name: "$eyeoffsety", params: 3, xy: true, yesno: -1 },
    { name: "$eyepercentage", params: 3, xy: true, yesno: -1 },
    { name: "$fgcolor", params: 5, xy: true, yesno: -1 },
    { name: "$fins", params: 3, xy: true, yesno: -1 },
    { name: "$flamethrowermode", params: 3, xy: true, yesno: -1 },
    { name: "$gameovermode", params: 3, xy: true, yesno: -1 },
    { name: "$gameticks", params: 2, xy: false, yesno: -1 },
    { name: "$gameticksxy", params: 3, xy: true, yesno: -1 },
    { name: "$group", params: 3, xy: true, yesno: -1 },
    { name: "$group2", params: 3, xy: true, yesno: -1 },
    { name: "$has", params: 1, xy: false, yesno: -1 },
    { name: "$hint", params: 0, xy: false, yesno: -1 },
    { name: "$icemeltsfromambienttemperature", params: 1, xy: false, yesno: 0 },
    { name: "$id", params: 3, xy: true, yesno: -1 },
    { name: "$ignorepattern", params: 4, xy: true, yesno: -1 },
    { name: "$instrument", params: 4, xy: true, yesno: -1 },
    { name: "$inverted", params: 3, xy: true, yesno: 2 },
    { name: "$lavacanmove", params: 1, xy: false, yesno: 0 },
    { name: "$lockeddoorcolor", params: 3, xy: true, yesno: -1 },
    { name: "$maxdistx", params: 3, xy: true, yesno: -1 },
    { name: "$message", params: 0, xy: false, yesno: -1 },
    { name: "$messagebackground", params: 1, xy: false, yesno: -1 },
    { name: "$messageborder", params: 1, xy: false, yesno: -1 },
    { name: "$messagecolor", params: 1, xy: false, yesno: -1 },
    { name: "$messageposition", params: 1, xy: false, yesno: -1 },
    { name: "$movable", params: 3, xy: true, yesno: 2 },
    { name: "$movermode", params: 3, xy: true, yesno: -1 },
    { name: "$musicbox", params: 4, xy: true, yesno: -1 },
    { name: "$noteoverride", params: 3, xy: true, yesno: -1 },
    { name: "$octaves", params: 3, xy: true, yesno: -1 },
    { name: "$notes", params: 0, xy: true, yesno: -1 },
    { name: "$onecommand", params: 3, xy: true, yesno: 2 },
    { name: "$onetime", params: 3, xy: true, yesno: 2 },
    { name: "$palette", params: 3, xy: true, yesno: -1 },
    { name: "$parameters", params: 6, xy: true, yesno: -1 },
    { name: "$part", params: 3, xy: true, yesno: -1 },
    { name: "$pattern", params: 0, xy: true, yesno: -1 },
    { name: "$pistonmode", params: 3, xy: true, yesno: -1 },
    { name: "$plantsswayamount", params: 1, xy: false, yesno: -1 },
    { name: "$plantsswayspeed", params: 1, xy: false, yesno: -1 },
    { name: "$playercanmovestones", params: 1, xy: false, yesno: 0 },
    { name: "$pupilpercentage", params: 3, xy: true, yesno: -1 },
    { name: "$pushermode", params: 3, xy: true, yesno: -1 },
    { name: "$question", params: 0, xy: true, yesno: -1 },
    { name: "$randomchance", params: 3, xy: true, yesno: -1 },
    { name: "$range", params: 3, xy: true, yesno: -1 },
    { name: "$redballdisplayoverride", params: 0, xy: false, yesno: -1 },
    { name: "$repeat", params: 3, xy: true, yesno: 2 },
    { name: "$restorepoint", params: 1, xy: false, yesno: -1 },
    { name: "$seaanemonesswayamount", params: 1, xy: false, yesno: -1 },
    { name: "$seaanemonesswayspeed", params: 1, xy: false, yesno: -1 },
    { name: "$sequence", params: 3, xy: true, yesno: 2 },
    { name: "$shape", params: 3, xy: true, yesno: -1 },
    { name: "$sound", params: 2, xy: false, yesno: 1 },
    { name: "$spikeballlookslikestone", params: 1, xy: false, yesno: 0 },
    { name: "$startlevelmessage", params: 0, xy: false, yesno: -1 },
    { name: "$stepspermeasure", params: 3, xy: true, yesno: -1 },
    { name: "$sticky", params: 3, xy: true, yesno: 2 },
    { name: "$stonepattern", params: 1, xy: false, yesno: -1 },
    { name: "$stripes", params: 3, xy: true, yesno: -1 },
    { name: "$swapleftright", params: 1, xy: false, yesno: 0 },
    { name: "$tail", params: 3, xy: true, yesno: -1 },
    { name: "$tailstripes", params: 3, xy: true, yesno: -1 },
    { name: "$target", params: 3, xy: true, yesno: -1 },
    { name: "$targetx", params: 3, xy: true, yesno: -1 },
    { name: "$targety", params: 3, xy: true, yesno: -1 },
    { name: "$text", params: 0, xy: true, yesno: -1 },
    { name: "$twoblueconnected", params: 1, xy: false, yesno: 0 },
    { name: "$userint1", params: 1, xy: false, yesno: -1 },
    { name: "$userint2", params: 1, xy: false, yesno: -1 },
    { name: "$userint3", params: 1, xy: false, yesno: -1 },
    { name: "$userint4", params: 1, xy: false, yesno: -1 },
    { name: "$userkey1", params: 0, xy: false, yesno: -1 },
    { name: "$userkey2", params: 0, xy: false, yesno: -1 },
    { name: "$userobjectmode", params: 3, xy: true, yesno: -1 },
    { name: "$value", params: 0, xy: true, yesno: -1 },
    { name: "$whiteballdisplayoverride", params: 0, xy: false, yesno: -1 },
  ];

  let gameTicks = 0;
  let group = 0;
  let info = null;
  let msg = "";
  let msgExtra = "";
  let p1 = -1;
  let val_int = 0;
  let val_str = "";
  let validXY = false;
  let volume = 0;
  let h = -1;
  let w = -1;
  let x = -1;
  let y = -1;

  for (let i = 0; i < settings.length; i++) {
    const setting = settings[i];
    p1 = setting.indexOf(":");
    if (p1 >= 0) {
      const name = setting.slice(0, p1).toLowerCase().trim();
      const value = setting.slice(p1 + 1).trim();
      const values = setting.slice(p1 + 1).split(",").map(value => value.trim());
      const valuesLowerCase = values.map(value => value.toLowerCase());
      if (values.length >= 2) {
        x = tryParseInt(values[0], -1);
        y = tryParseInt(values[1], -1);
        validXY = ((x >= 0) && (y >= 0) && (x < data[0].length) && (y < data.length));
      }
      info = getSettingInfo(name, settingsInfo);
      if (info !== null) {
        if (info.xy && !validXY) {
          msg += `${settingNr(i)}Invalid or missing coordinates.\n`;
        }
        if (info.yesno >= 0 && values.length > info.yesno) {
          if (valuesLowerCase[info.yesno] !== "yes" && valuesLowerCase[info.yesno] !== "no") {
            msg += `${settingNr(i)}yes or no expected.\n`;
          }
        }
        if ((info.params === 0) || (values.length === info.params)) {
          switch (name) {
            case "$activesides":
              if (values.length < 3) {
                msg += `${settingNr(i)}At least 3 arguments expected for ${name}.\n`;
              }
              if (validXY && !["η", 178, "ђ", 255, "Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No mover, detector or user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$addnotes":
            case "$notes":
              if (values.length < 3) {
                msg += `${settingNr(i)}At least 3 arguments expected for ${name}.\n`;
              }
              if (validXY && !["M", 157].includes(data[y][x])) {
                msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$answer":
              val_str = getStringAfterCoordinates(value);
              if (val_str.trim() === "") {
                msg += `${settingNr(i)}Empty value for answer.\n`;
              }
              if (validXY && !["ҹ", "Ҹ", "Ҽ", "Ӆ", 241, 242, 243, 245].includes(data[y][x])) {
                msg += `${settingNr(i)}No question stone, answer ball or tropical fish found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$answerballmode":
              if (!answerBallModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid answer ball mode ${values[2]}.\n`;
              }
              if (validXY && !["ҹ", "Ӆ", 242, 245].includes(data[y][x])) {
                msg += `${settingNr(i)}No answer ball found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$background":
            case "$bgcolor":
            case "$fgcolor":
            case "$ignorepattern":
              w = tryParseInt(values[2], -1);
              h = tryParseInt(values[3], -1);
              if (w < 1) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for width.\n`;
              }
              if (h < 1) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for height.\n`;
              }
              if (((x + w - 1) >= data[0].length) || ((y + h - 1) >= data.length)) {
                msg += `${settingNr(i)}The area exceeds the game raster.\n`;
              }
              break;
            case "$canfall":
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$canjumphigh":
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$changer":
              if (validXY && !["Ӄ", 244].includes(data[y][x])) {
                msg += `${settingNr(i)}No changer found at the coordinates ${x}, ${y}.\n`;
              }
              if (!checkColor(values[3])) {
                msg += `${settingNr(i)}Invalid value ${values[3]} for color 1.\n`;
              }
              if (!checkColor(values[4])) {
                msg += `${settingNr(i)}Invalid value ${values[4]} for color 2.\n`;
              }
              if (valuesLowerCase[3] === valuesLowerCase[4]) {
                msg += `${settingNr(i)}A changer must have two different colors.\n`;
              }
              break;
            case "$color":
              if (!["elevator", "elevatorarrow", "water"].includes(valuesLowerCase[0])) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for object name.\n`;
              }
              break;
            case "$color1":
            case "$color2":
            case "$color3":
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$combustible":
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$condition":
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$conveyorbeltmode":
              if (!conveyorBeltModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid conveyor mode ${values[2]}.\n`;
              }
              if (validXY && !["{", 171].includes(data[y][x])) {
                msg += `${settingNr(i)}No conveyor found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$delifnearsameid":
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$detectormode":
              if (!detectorModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid detector mode ${values[2]}.\n`;
              }
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$direction":
              switch (data[y][x]) {
                case "M":
                case 157:
                  if (!["left", "right", "up", "down"].includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for direction.\n`;
                  }
                  break;
                case "{":
                case 171:
                  if (!["left", "right", "none"].includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for direction.\n`;
                  }
                  break;
                case "η":
                case 178:
                  if (!moverDirections().includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for direction.\n`;
                  }
                  break;
                case "њ":
                case 209:
                  if (!["left", "right", "up", "down"].includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for direction.\n`;
                  }
                  break;
                case "й":
                case 257:
                  if (!["left", "right", "up", "down"].includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for direction.\n`;
                  }
                  break;
                case "Ӿ":
                case 263:
                  if (!userObjectDirections().includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for direction.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No conveyor belt, flamethrower, mover, music box, pusher or user object found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$disappearingstonemode":
              if (!disappearingStoneModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid disappearing stone mode ${values[2]}.\n`;
              }
              if (validXY && !["Џ", 198].includes(data[y][x])) {
                msg += `${settingNr(i)}No disappearing stone found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$display":
              if (!displayModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid value for display ${values[2]}.\n`;
              }
              if (validXY && !["M", "ђ", "й", 157, 255, 257].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector, flamethrower or music box found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$displaysize":
              w = tryParseInt(values[0], -1);
              h = tryParseInt(values[1], -1);
              if (w < 10) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for columns.\n`;
              }
              if (h < 10) {
                msg += `${settingNr(i)}Invalid value ${values[1]} for rows.\n`;
              }
              break;
            case "$electricitymode":
              if (!electricityModes().includes(values[0])) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for electricitymode.\n`;
              }
              break;
            case "$event":
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$extra":
              val_int = tryParseInt(values[0], -1);
              if ((val_int < 0) || (val_int > 1)) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for extra.\n`;
              }
              break;
            case "$eyeoffsetx":
            case "$eyeoffsety":
              val_int = tryParseInt(values[2], -1);
              if ((val_int < -50) || (val_int > 50)) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for eye offset.\n`;
              }
              break;
            case "$eyepercentage":
            case "$pupilpercentage":
              val_int = tryParseInt(values[2], -1);
              if ((val_int < 0) || (val_int > 100)) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for percentage.\n`;
              }
              if (validXY && !["Ҽ", 243].includes(data[y][x])) {
                msg += `${settingNr(i)}No tropical fish found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$fins":
              switch (data[y][x]) {
                case "Ҽ":
                case 243:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > tropicalFishFinVariations)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for fins.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No tropical fish found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$flamethrowermode":
              if (!flamethrowerModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid flamethrower mode ${values[2]}.\n`;
              }
              if (validXY && !["й", 257].includes(data[y][x])) {
                msg += `${settingNr(i)}No flamethrower found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$gameovermode":
              if (!gameOverModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid game over mode ${values[2]}.\n`;
              }
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$gameticks":
              if (!["brownball", "conveyorbelt", "disappearingstone", "fish", "elevator", "ice", "lava", "message",
                "mover", "phaseability", "pinkball", "piston", "pusher", "timebomb", "tropicalfish", "userobject", "yellowball", "yellowslowdowner"].includes(valuesLowerCase[0])) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for object name.\n`;
              }
              gameTicks = tryParseInt(values[1], -1);
              if ((gameTicks < 0) || ((gameTicks < 1) && !["mover", "tropicalfish"].includes(valuesLowerCase[0]))) {
                msg += `${settingNr(i)}Invalid value ${values[1]} for ticks.\n`;
              }
              break;
            case "$gameticksxy":
              if (validXY && ![")", "й", "Ӿ", 167, 257, 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No delay, flame thrower or user object found at the coordinates ${x}, ${y}.\n`;
              }
              gameTicks = tryParseInt(values[2], -1);
              if (gameTicks < 0) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for ticks.\n`;
              }
              break;
            case "$group":
              group = tryParseInt(values[2], -1);
              if ((group < 1) || (group > 32)) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for group.\n`;
              }
              break;
            case "$group2":
              group = tryParseInt(values[2], -1);
              if ((group < 0) || (group > 32)) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for group2.\n`;
              }
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$has":
              if (!["nothing", "brownball", "coilspring", "divingglasses", "fishfood", "freezegun", "key", "bluekey", "greenkey", "pinkkey", "purplekey",
                "redkey", "whitekey", "yellowkey", "ladder", "lightblueball", "orangeball", "pickaxe", "pinkball", "propeller",
                "purpleball", "redball", "selfdestructingteleportscreator", "shrinker", "telekineticpower", "teleportscreator", "whiteball",
                "weakstone", "yellowball"].includes(valuesLowerCase[0])) {
                msg += `${settingNr(i)}Invalid object or ability ${values[0]}.\n`;
              }
              break;
            case "$id":
              val_int = tryParseInt(values[2], -1);
              if ((val_int < 0) || (val_int > 1000)) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for ID.\n`;
              }
              break;
            case "$instrument":
              if (!instruments().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid instrument ${values[2]}.\n`;
              }
              volume = tryParseInt(values[3], -1);
              if ((volume < 0) || (volume > 100)) {
                msg += `${settingNr(i)}Invalid value ${values[3]} for volume.\n`;
              }
              if (validXY && !["M", 157].includes(data[y][x])) {
                msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$inverted":
              if (validXY && !["Ù", "Ì", "Ö", "Ë", "η", 159, 161, 163, 165, 178].includes(data[y][x])) {
                msg += `${settingNr(i)}No piston or mover found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$lockeddoorcolor":
              if (!lockedDoorColors().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid locked door color ${values[2]}.\n`;
              }
              if (validXY && !["k", "l", 29, 30].includes(data[y][x])) {
                msg += `${settingNr(i)}No key or locked door found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$maxdistx":
              if (validXY && !["f", 27, "Ҽ", 243].includes(data[y][x])) {
                msg += `${settingNr(i)}No fish found at the coordinates ${x}, ${y}.\n`;
              }
              val_int = tryParseInt(values[2], -1);
              if (val_int < 0) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for distance.\n`;
              }
              break;
            case "$movable":
              if (validXY && !["Ω", "ω", "Φ", "φ", "њ", "ђ", "й", "Ӿ", 109, 110, 111, 112, 209, 255, 257, 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector, flamethrower, force, pusher or user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$movermode":
              if (!moverModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid mover mode ${values[2]}.\n`;
              }
              if (validXY && !["η", 178].includes(data[y][x])) {
                msg += `${settingNr(i)}No mover found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$musicbox":
              if (!musicBoxModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid music box mode ${values[2]}.\n`;
              }
              gameTicks = tryParseInt(values[3], -1);
              if ((gameTicks < 1) || (gameTicks > 100)) {
                msg += `${settingNr(i)}Invalid value ${values[3]} for delay.\n`;
              }
              if (validXY && !["M", 157].includes(data[y][x])) {
                msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$noteoverride":
              switch (data[y][x]) {
                case "M":
                case 157:
                  if (values[2].trim() === "") {
                    msg += `${settingNr(i)}Empty value for note override.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$octaves":
              switch (data[y][x]) {
                case "M":
                case 157:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > 2)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for octaves.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$onecommand":
            case "$onetime":
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$palette":
              switch (data[y][x]) {
                case "Ҽ":
                case 243:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > tropicalFishPalettes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for palette.\n`;
                  }
                  break;
                case "Ӑ":
                case 252:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > seaAnemonesPalettes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for palette.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No tropical fish or sea anemone found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$parameters":
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$part":
              switch (data[y][x]) {
                case "M":
                case 157:
                  if (!["top", "middle", "bottom"].includes(valuesLowerCase[2])) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for part.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$pattern":
              if (values.length < 3) {
                msg += `${settingNr(i)}At least 3 arguments expected for ${name}.\n`;
              }
              if (validXY && !["Џ", 198].includes(data[y][x])) {
                msg += `${settingNr(i)}No disappearing stone found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$pistonmode":
              if (!pistonModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid piston mode ${values[2]}.\n`;
              }
              if (validXY && !["Ù", "Ì", "Ö", "Ë", 159, 161, 163, 165].includes(data[y][x])) {
                msg += `${settingNr(i)}No piston found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$darkpercentage":
            case "$plantsswayamount":
            case "$plantsswayspeed":
            case "$seaanemonesswayamount":
            case "$seaanemonesswayspeed":
              val_int = tryParseInt(values[0], -1);
              if ((val_int < 0) || (val_int > 100)) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for percentage.\n`;
              }
              break;
            case "$pushermode":
              if (!pusherModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid pusher mode ${values[2]}.\n`;
              }
              if (validXY && !["њ", 209].includes(data[y][x])) {
                msg += `${settingNr(i)}No pusher found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$question":
              val_str = getStringAfterCoordinates(value);
              if (val_str.trim() === "") {
                msg += `${settingNr(i)}Empty value for question.\n`;
              }
              if (validXY && !["Ҹ", 241].includes(data[y][x])) {
                msg += `${settingNr(i)}No question stone found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$randomchance":
              val_int = tryParseInt(values[2], -1);
              if ((val_int < 0) || (val_int > 100)) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for percentage.\n`;
              }
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$range":
              switch (data[y][x]) {
                case "ђ":
                case 255:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > detectorMaxRange)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for range.\n`;
                  }
                  break;
                case "й":
                case 257:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > flamethrowerMaxRange)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for range.\n`;
                  }
                  break;
                case "Ӿ":
                case 263:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > userObjectMaxRange)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for range.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No detector, flamethrower or user object found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$repeat":
              if (validXY && !["M", 157].includes(data[y][x])) {
                msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$restorepoint":
              val_int = tryParseInt(values[0], -1);
              if ((val_int < 0) || (val_int > 1)) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for restore point.\n`;
              }
              break;
            case "$sequence":
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$shape":
              switch (data[y][x]) {
                case "Ҽ":
                case 243:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > tropicalFishShapes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for shape.\n`;
                  }
                  break;
                case "Ӑ":
                case 252:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > seaAnemonesShapes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for shape.\n`;
                  }
                  break;
                case "Ӿ":
                case 263:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > userObjectShapes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for shape.\n`;
                  }
                  break;
                default:
                  // No object check, because a sea anemone is a background object 
                  break;
              }
              break;
            case "$sound":
              if (!["burninginlava", "eating", "openingdoor"].includes(valuesLowerCase[0])) {
                msg += `${settingNr(i)}Invalid event ${values[0]}.\n`;
              }
              break;
            case "spikeballlookslikestone":
              break;
            case "$stepspermeasure":
              switch (data[y][x]) {
                case "M":
                case 157:
                  val_int = tryParseInt(values[2], -1);
                  if (val_int < 0 || val_int > 1000) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for the number of steps per measure.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No music box found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$sticky":
              if (validXY && !["Ù", "Ì", "Ö", "Ë", 159, 161, 163, 165].includes(data[y][x])) {
                msg += `${settingNr(i)}No piston found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$stonepattern":
              val_int = tryParseInt(values[0], -1);
              if ((val_int < 0) || (val_int > maxStonePatterns)) {
                msg += `${settingNr(i)}Invalid value ${values[0]} for stone pattern number.\n`;
              }
              break;
            case "$stripes":
              switch (data[y][x]) {
                case "Ҽ":
                case 243:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 0) || (val_int > tropicalFishStripes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for stripes.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No tropical fish found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$tail":
              switch (data[y][x]) {
                case "Ҽ":
                case 243:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 1) || (val_int > tropicalFishTails)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for tail.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No tropical fish found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$tailstripes":
              switch (data[y][x]) {
                case "Ҽ":
                case 243:
                  val_int = tryParseInt(values[2], -1);
                  if ((val_int < 0) || (val_int > tropicalFishTailStripes)) {
                    msg += `${settingNr(i)}Invalid value ${values[2]} for tail stripes.\n`;
                  }
                  break;
                default:
                  msg += `${settingNr(i)}No tropical fish found at the coordinates ${x}, ${y}.\n`;
                  break;
              }
              break;
            case "$target":
              if (!detectorTargets().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid target ${values[2]}.\n`;
              }
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$targetx":
            case "$targety":
              val_int = tryParseInt(values[2], -1);
              if (val_int < 0) {
                msg += `${settingNr(i)}Invalid value ${values[2]} for ${name}.\n`;
              }
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$text":
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$twoblueconnected":
              break;
            case "$userint1":
            case "$userint2":
            case "$userint3":
            case "$userint4":
              val_int = tryParseInt(value, null);
              if (val_int === null) {
                msg += `${settingNr(i)}Invalid value ${value} for userInt${name.slice(name.length - 1)}.\n`;
              }
              break;
            case "$userobjectmode":
              if (!userObjectModes().includes(valuesLowerCase[2])) {
                msg += `${settingNr(i)}Invalid user object mode ${values[2]}.\n`;
              }
              if (validXY && !["Ӿ", 263].includes(data[y][x])) {
                msg += `${settingNr(i)}No user object found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            case "$value":
              if (validXY && !["ђ", 255].includes(data[y][x])) {
                msg += `${settingNr(i)}No detector found at the coordinates ${x}, ${y}.\n`;
              }
              break;
            default:
              break;
          }
        } else {
          msg += `${settingNr(i)}${info.params} arguments expected for ${name}.\n`;
        }
      } else {
        msg += `${settingNr(i)}Invalid setting name ${name}.`;
        switch (name) {
          case "$addnote":
            msgExtra = "$addnotes";
            break;
          case "$backcolor":
          case "$backcolour":
          case "$backgroundcolor":
          case "$backgroundcolour":
          case "$bgcolour":
            msgExtra = "$bgcolor";
            break;
          case "$conveyerbeltmode":
          case "$conveyorbandmode":
          case "$conveyormode":
          case "$conveyerbandmode":
          case "$conveyermode":
            msgExtra = "$conveyorbeltmode";
            break;
          case "$size":
          case "$maxsize":
            msgExtra = "$displaysize";
            break;
          case "$delay":
          case "$ticks":
          case "$time":
            msgExtra = "$gameticks";
            break;
          case "$delayxy":
          case "$ticksxy":
          case "$timexy":
            msgExtra = "$gameticksxy";
            break;
          case "$color":
          case "$colour":
          case "$fgcolour":
          case "$foregroundcolor":
          case "$foregroundcolour":
          case "$frontcolor":
          case "$frontcolour":
            msgExtra = "$fgcolor";
            break;
          case "$help":
            msgExtra = "$hint";
            break;
          case "$ignorestonepattern":
          case "$nopattern":
          case "$nostonepattern":
            msgExtra = "$ignorepattern";
            break;
          case "$invert":
          case "$reverse":
            msgExtra = "$inverted";
            break;
          case "$note":
            msgExtra = "$notes";
            break;
          case "$jukebox":
          case "$musicblock":
          case "$noteblock":
          case "$notebox":
            msgExtra = "$musicbox";
            break;
          case "$startmessage":
          case "$startupmessage":
            msgExtra = "$startlevelmessage";
            break;
          case "$timing":
            msgExtra = "$pattern";
            break;
          default:
            msgExtra = "";
            break;
        }
        if (msgExtra !== "") {
          msg += ` Perhaps you mean ${msgExtra}.`;
        }
        msg += "\n";
      }

    } else {
      msg += `${settingNr(i)}Colon (:) expected.\n`;
    }
  }
  return msg;
}

export function displayLevelNumber(level, addInfo = false) {
  let current = -1;
  let result = "?";
  let series = "?";
  let total = 0;

  if ((level >= series1Start) && (level <= series1End)) {
    current = (level - series1Start) + 1;
    total = (series1End - series1Start) + 1;
    series = "Series 1";
  } else if ((level >= series2Start) && (level <= series2End)) {
    current = (level - series2Start) + 1;
    total = (series2End - series2Start) + 1;
    series = "Series 2";
  } else if ((level >= series3Start) && (level <= series3End)) {
    current = (level - series3Start) + 1;
    total = (series3End - series3Start) + 1;
    series = "Series 3";
  } else if ((level >= series4Start) && (level <= series4End)) {
    current = (level - series4Start) + 1;
    total = (series4End - series4Start) + 1;
    series = "Series 4";
  } else if ((level >= series5Start) && (level <= series5End)) {
    current = (level - series5Start) + 1;
    total = (series5End - series5Start) + 1;
    series = "Series 5";
  } else if ((level >= seriesSmallStart) && (level <= seriesSmallEnd)) {
    current = (level - seriesSmallStart) + 1;
    total = (seriesSmallEnd - seriesSmallStart) + 1;
    series = "Small";
  } else if ((level >= seriesEasy1Start) && (level <= seriesEasy1End)) {
    current = (level - seriesEasy1Start) + 1;
    total = (seriesEasy1End - seriesEasy1Start) + 1;
    series = "Easy 1";
  } else if ((level >= seriesExtremeStart) && (level <= seriesExtremeEnd)) {
    current = (level - seriesExtremeStart) + 1;
    total = (seriesExtremeEnd - seriesExtremeStart) + 1;
    series = "Extreme";
  } else if ((level >= seriesMusic1Start) && (level <= seriesMusic1End)) {
    current = (level - seriesMusic1Start) + 1;
    total = (seriesMusic1End - seriesMusic1Start) + 1;
    series = "Music 1";
  } else if ((level >= seriesSecretStart) && (level <= seriesSecretEnd)) {
    current = (level - seriesSecretStart) + 1;
    total = (seriesSecretEnd - seriesSecretStart) + 1;
    series = "Secret series";
  } else if ((level >= hiddenMiniSeries1Start) && (level <= hiddenMiniSeries1End)) {
    current = (level - hiddenMiniSeries1Start) + 1;
    total = (hiddenMiniSeries1End - hiddenMiniSeries1Start) + 1;
    series = "Hidden mini series 1";
  } else if ((level >= series6Start) && (level <= series6End)) {
    current = (level - series6Start) + 1;
    total = (series6End - series6Start) + 1;
    series = "Series 6";
  } else if ((level >= seriesEasy2Start) && (level <= seriesEasy2End)) {
    current = (level - seriesEasy2Start) + 1;
    total = (seriesEasy2End - seriesEasy2Start) + 1;
    series = "Easy 2";
  } else if ((level >= seriesMusic2Start) && (level <= seriesMusic2End)) {
    current = (level - seriesMusic2Start) + 1;
    total = (seriesMusic2End - seriesMusic2Start) + 1;
    series = "Music 2";
  } else if ((level >= seriesMathStart) && (level <= seriesMathEnd)) {
    current = (level - seriesMathStart) + 1;
    total = (seriesMathEnd - seriesMathStart) + 1;
    series = "Math";
  } else if ((level >= seriesLanguageStart) && (level <= seriesLanguageEnd)) {
    current = (level - seriesLanguageStart) + 1;
    total = (seriesLanguageEnd - seriesLanguageStart) + 1;
    series = "Language";
  } else if ((level >= seriesFishStart) && (level <= seriesFishEnd)) {
    current = (level - seriesFishStart) + 1;
    total = (seriesFishEnd - seriesFishStart) + 1;
    series = "Fish";
  } else if ((level >= seriesProgrammingStart) && (level <= seriesProgrammingEnd)) {
    current = (level - seriesProgrammingStart) + 1;
    total = (seriesProgrammingEnd - seriesProgrammingStart) + 1;
    series = "Programming";
  } else if ((level >= seriesAnnoyingStart) && (level <= seriesAnnoyingEnd)) {
    current = (level - seriesAnnoyingStart) + 1;
    total = (seriesAnnoyingEnd - seriesAnnoyingStart) + 1;
    series = "Annoying";
  } else if ((level >= seriesPatternsStart) && (level <= seriesPatternsEnd)) {
    current = (level - seriesPatternsStart) + 1;
    total = (seriesPatternsEnd - seriesPatternsStart) + 1;
    series = "Patterns";
  } else if ((level >= seriesGhostsStart) && (level <= seriesGhostsEnd)) {
    current = (level - seriesGhostsStart) + 1;
    total = (seriesGhostsEnd - seriesGhostsStart) + 1;
    series = "Ghosts and Monsters";
  }

  if (current === -1) {
    return "?";
  }

  result = "";
  if (addInfo) {
    result += series + " - ";
  }
  result += current.toString();
  if (addInfo) {
    result += " of " + total.toString();
  }
  return result;
}

export function firstOfSeries(level) {
  return [series1Start, series2Start, series3Start, series4Start, series5Start,
    seriesSmallStart, seriesEasy1Start, seriesExtremeStart, seriesMusic1Start, series6Start,
    seriesEasy2Start, seriesMusic2Start, seriesMathStart, seriesLanguageStart, seriesFishStart,
    seriesProgrammingStart, seriesAnnoyingStart, seriesPatternsStart, seriesGhostsStart].includes(level)
}

export function fixLevel(backData, gameData, gameInfo) {
  const empty = [];
  const gravityChangerPositions = [];
  let result = "";
  let deleteCells = [];
  let errorGameRotatorInNonSquareLevel = false;
  let errorMoreThanTwoBlueBalls = false;
  let foundBlue = false;
  let foundGravityChanger = false;
  let foundLava = false;
  let foundSmallGreen = false;
  let foundWater = false;
  let nBlueBalls = 0;
  let nPurpleSelfDestructingTeleports = [];
  let nSelfDestructingTeleports = [];
  let nSmallGreenBalls = 0;
  let nTeleports = [];
  let used = 0;
  const xMax = gameData[0].length - 1;
  const yMax = gameData.length - 1;
  let x = -1;
  let y = -1;

  for (let i = 0; i < 32; i++) {
    nPurpleSelfDestructingTeleports.push(0);
    nSelfDestructingTeleports.push(0);
    nTeleports.push(0);
  }

  for (let i = gameData.length - 1; i >= 0; i--) {
    for (let j = 0; j <= xMax; j++) {
      const gd = gameData[i][j];
      const bd = backData[i][j];
      switch (gd) {
        case 0:
          if ((empty.length < 5) && (j > 0) && (i > 0) && (j < xMax) && (i < (gameData.length - 1))) {
            empty.push({ x: j, y: i });
          }
          break;
        case 3:
          foundSmallGreen = true;
          nSmallGreenBalls++;
          break;
        case 2:
          foundBlue = true;
          nBlueBalls++;
          if (nBlueBalls > 2) {
            errorMoreThanTwoBlueBalls = true;
            gameData[i][j] = 0;
            nBlueBalls--;
          }
          break;
        case 22:
          foundLava = true;
          break;
        case 89:
        case 183:
          if (xMax !== yMax) {
            errorGameRotatorInNonSquareLevel = true;
            gameData[i][j] = 0;
          }
          break;
        case 184:
        case 185:
          foundGravityChanger = true;
          gravityChangerPositions.push({ x: j, y: i });
          break;
        default:
          break;
      }
      switch (bd) {
        case 20:
        case 23:
        case 113:
        case 114:
          foundWater = true;
          break;
        default:
          break;
      }
    }
  }

  if (errorGameRotatorInNonSquareLevel) {
    result += "There was a game rotator in a non square level.\n";
  }
  if (errorMoreThanTwoBlueBalls) {
    result += "There were more than two blue balls.\n";
  }
  if (foundGravityChanger && (foundWater || foundLava)) {
    result += "There was a gravity changer in a level with water and/or lava.\n";
    for (let i = 0; i < gravityChangerPositions.length; i++) {
      const position = gravityChangerPositions[i];
      gameData[position.y][position.x] = 0;
    }
  }

  if (!foundBlue) {
    result += "There was no blue ball.\n";
    if (used < empty.length) {
      x = empty[used].x;
      y = empty[used].y;
      used++;
    } else {
      x = 1;
      y = gameData.length - 2;
    }
    gameData[y][x] = 2;
    gameInfo.blueBall.x = x;
    gameInfo.blueBall.y = y;
  }

  for (let i = 0; i < gameInfo.teleports.length; i++) {
    const teleport = gameInfo.teleports[i];
    if (teleport.color === "white" && !teleport.selfDestructing) {
      nTeleports[teleport.group - 1]++;
    }
    if (teleport.color === "white" && teleport.selfDestructing) {
      nSelfDestructingTeleports[teleport.group - 1]++;
    }
    if (teleport.color === getPurpleTeleportColor() && teleport.selfDestructing) {
      nPurpleSelfDestructingTeleports[teleport.group - 1]++;
    }
  }
  for (let i = 0; i < nTeleports.length; i++) {
    if ((nTeleports[i] !== 0) && (nTeleports[i] !== 2)) {
      for (let j = 0; j < gameInfo.teleports.length; j++) {
        const teleport = gameInfo.teleports[j];
        if ((teleport.group === (i + 1)) && (teleport.color === "white") && !teleport.selfDestructing) {
          deleteCells.push({ x: teleport.x, y: teleport.y });
        }
      }
      result += `There was an invalid number of teleports in group ${i + 1}.\n`;
    }
  }
  for (let i = 0; i < nSelfDestructingTeleports.length; i++) {
    if ((nSelfDestructingTeleports[i] !== 0) && (nSelfDestructingTeleports[i] !== 2)) {
      for (let j = 0; j < gameInfo.teleports.length; j++) {
        const teleport = gameInfo.teleports[j];
        if ((teleport.group === (i + 1)) && (teleport.color === "white") && teleport.selfDestructing) {
          deleteCells.push({ x: teleport.x, y: teleport.y });
        }
      }
      result += `There was an invalid number of self-destructing teleports in group ${i + 1}.\n`;
    }
  }
  for (let i = 0; i < nPurpleSelfDestructingTeleports.length; i++) {
    if ((nPurpleSelfDestructingTeleports[i] !== 0) && (nPurpleSelfDestructingTeleports[i] !== 2)) {
      for (let j = 0; j < gameInfo.teleports.length; j++) {
        const teleport = gameInfo.teleports[j];
        if ((teleport.group === (i + 1)) && (teleport.color === getPurpleTeleportColor()) && teleport.selfDestructing) {
          deleteCells.push({ x: teleport.x, y: teleport.y });
        }
      }
      result += `There was an invalid number of purple self-destructing teleports in group ${i + 1}.\n`;
    }
  }
  for (let i = 0; i < deleteCells.length; i++) {
    x = deleteCells[i].x;
    y = deleteCells[i].y;
    if (backData[y][x] === 170) {
      deleteIfPurpleTeleport(backData, gameInfo, x, y);
    } else {
      removeObject(backData, gameData, gameInfo, x, y);
    }
  }

  if (!foundSmallGreen) {
    result += "There was no small green ball.\n";
    if (used < empty.length) {
      x = empty[used].x;
      y = empty[used].y;
      used++;
    } else {
      x = 2;
      y = gameData.length - 2;
    }
    gameData[y][x] = 3;
    nSmallGreenBalls = 1;
  }
  gameInfo.greenBalls = nSmallGreenBalls;

  gameInfo.twoBlue = (nBlueBalls === 2);

  if (result !== "") {
    result = "The folowing problems were fixed. Please review the level.\n" + result;
  }
  return result;
}

export function getAllLevels() {
  let levels = [];

  for (let i = series1Start; i <= series1End; i++) {
    levels.push(i);
  }
  for (let i = series2Start; i <= series2End; i++) {
    levels.push(i);
  }
  for (let i = series3Start; i <= series3End; i++) {
    levels.push(i);
  }
  for (let i = series4Start; i <= series4End; i++) {
    levels.push(i);
  }
  for (let i = series5Start; i <= series5End; i++) {
    levels.push(i);
  }
  for (let i = seriesSmallStart; i <= seriesSmallEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesExtremeStart; i <= seriesExtremeEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesSecretStart; i <= seriesSecretEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesEasy1Start; i <= seriesEasy1End; i++) {
    levels.push(i);
  }
  for (let i = hiddenMiniSeries1Start; i <= hiddenMiniSeries1End; i++) {
    levels.push(i);
  }
  for (let i = seriesMusic1Start; i <= seriesMusic1End; i++) {
    levels.push(i);
  }
  for (let i = series6Start; i <= series6End; i++) {
    levels.push(i);
  }
  for (let i = seriesEasy2Start; i <= seriesEasy2End; i++) {
    levels.push(i);
  }
  for (let i = seriesMusic2Start; i <= seriesMusic2End; i++) {
    levels.push(i);
  }
  for (let i = seriesMathStart; i <= seriesMathEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesLanguageStart; i <= seriesLanguageEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesFishStart; i <= seriesFishEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesProgrammingStart; i <= seriesProgrammingEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesAnnoyingStart; i <= seriesAnnoyingEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesPatternsStart; i <= seriesPatternsEnd; i++) {
    levels.push(i);
  }
  for (let i = seriesGhostsStart; i <= seriesGhostsEnd; i++) {
    levels.push(i);
  }
  if (globalVars.uf) {
    for (let i = seriesChroniaPollaStart; i <= seriesChroniaPollaEnd; i++) {
      levels.push(i);
    }
  }
  return levels;
}

function getSettingInfo(name, settingsInfo) {
  let info = null;

  for (let i = 0; i < settingsInfo.length; i++) {
    if (name === settingsInfo[i].name) {
      info = settingsInfo[i];
    }
  }
  return info;
}

export function getHiddenMiniStart() {
  return hiddenMiniSeries1Start;
}

export function getSecretStart() {
  return seriesSecretStart;
}

export async function getLevel(n, gateTravelling = false) {
  let result = [];

  if ((n >= series1Start && n <= series1End) ||
    (n >= series2Start && n <= series2End) ||
    (n >= series3Start && n <= series3End) ||
    (n >= series4Start && n <= series4End) ||
    (n >= series5Start && n <= series5End) ||
    (n >= seriesSmallStart && n <= seriesSmallEnd) ||
    (n >= seriesEasy1Start && n <= seriesEasy1End) ||
    (n >= seriesExtremeStart && n <= seriesExtremeEnd) ||
    (n >= seriesMusic1Start && n <= seriesMusic1End) ||
    (n >= seriesSecretStart && n <= seriesSecretEnd) ||
    (n >= hiddenMiniSeries1Start && n <= hiddenMiniSeries1End) ||
    (n >= seriesChroniaPollaStart && n <= seriesChroniaPollaEnd) ||
    ((globalVars.uf || globalVars.up) && (
      (n >= series6Start && n <= series6End) ||
      (n >= seriesEasy2Start && n <= seriesEasy2End) ||
      (n >= seriesMusic2Start && n <= seriesMusic2End) ||
      (n >= seriesMathStart && n <= seriesMathEnd) ||
      (n >= seriesLanguageStart && n <= seriesLanguageEnd) ||
      (n >= seriesFishStart && n <= seriesFishEnd) ||
      (n >= seriesProgrammingStart && n <= seriesProgrammingEnd) ||
      (n >= seriesAnnoyingStart && n <= seriesAnnoyingEnd) ||
      (n >= seriesPatternsStart && n <= seriesPatternsEnd) ||
      (n >= seriesGhostsStart && n <= seriesGhostsEnd)
    )) ||
    ((n >= 9995) && (n <= 9999)) ||
    (n === 0)
  ) {
    result = await loadFromFile(n, gateTravelling);
  } else {
    result = await loadFromFile(1000, false);
  }
  return result;
}

export function getRandomLevel(currentLevel) {
  let levels = [];
  let result = currentLevel;

  levels.push(series1Start);
  levels.push(series2Start);
  levels.push(series3Start);
  levels.push(series4Start);
  levels.push(series5Start);
  levels.push(seriesSmallStart);
  levels.push(seriesEasy1Start);
  levels.push(seriesExtremeStart);
  levels.push(seriesMusic1Start);

  for (let i = 0; i < solvedLevels.length; i++) {
    const level = solvedLevels[i];
    if (!levels.includes(level)) {
      levels.push(level);
    }
    if (!levels.includes(level + 1)) {
      levels.push(level + 1);
    }
  }

  while (result === currentLevel) {
    result = levels[randomInt(0, levels.length - 1)];
  }
  return result;
}

function getStringAfterCoordinates(value) {
  let result = "";
  let n = 0;
  for (let i = 0; i < value.length; i++) {
    if (n >= 2) {
      result += value[i];
    }
    if (value[i] === ",") {
      n++;
    }
  }
  result = result.trim();
  return result;
}

export function isChroniaPolla(n) {
  return ((n >= seriesChroniaPollaStart) && (n <= seriesChroniaPollaEnd));
}

export function isExtra(n) {
  return (
    ((n >= series4Start) && (n <= series4End)) ||
    ((n >= series5Start) && (n <= series5End)) ||
    ((n >= series6Start) && (n <= series6End)) ||
    ((n >= seriesEasy2Start) && (n <= seriesEasy2End)) ||
    ((n >= seriesMusic2Start) && (n <= seriesMusic2End)) ||
    ((n >= seriesMathStart) && (n <= seriesMathEnd)) ||
    ((n >= seriesLanguageStart) && (n <= seriesLanguageEnd)) ||
    ((n >= seriesFishStart) && (n <= seriesFishEnd)) ||
    ((n >= seriesProgrammingStart) && (n <= seriesProgrammingEnd)) ||
    ((n >= seriesAnnoyingStart) && (n <= seriesAnnoyingEnd)) ||
    ((n >= seriesPatternsStart) && (n <= seriesPatternsEnd)) ||
    ((n >= seriesGhostsStart) && (n <= seriesGhostsEnd))
  )
}

function isYesOrNo(s) {
  return (s === "yes" || s === "no");
}

async function loadFromFile(n, gateTravelling = false) {
  let levelData = [];
  let levelSettings = [];
  let msg = "";
  let fn = n.toString();
  while (fn.length < 4) {
    fn = "0" + fn;
  }
  fn = `/Levels/` + fn;
  if (gateTravelling) {
    fn += "g";
  }
  fn += ".dat";
  try {
    const response = await fetch(fn);
    if (!response.ok) throw new Error(`Failed to load file: ${fn}`);

    const d = await response.text();
    const data = d.split("\n");
    for (let i = 0; i < data.length; i++) {
      const line = data[i].trim();
      if ((line !== "") && !line.startsWith("//")) {
        if (line.startsWith("$")) {
          levelSettings.push(line);
        } else {
          levelData.push(line);
        }
      }
    }

    msg = checkLevel(levelData, levelSettings);
    if (msg !== "") {
      throw new Error(msg);
    }
  } catch (err) {
    levelSettings = null;
    levelSettings = [];
    levelData = null;
    levelData = [
      "11111111111111111111111111111111111111111",
      "1                                       1",
      "1   55555  5555   5555    555   5555    1",
      "1   5      5   5  5   5  5   5  5   5   1",
      "1   555    5555   5555   5   5  5555    1",
      "1   5      5  5   5  5   5   5  5  5    1",
      "1   55555  5   5  5   5   555   5   5  31",
      "1 2                                     1",
      "11111111111111111111111111111111111111111"
    ];
  }
  return { levelSettings, levelData, error: msg };
}

export function loadLevelSettings(backData, gameData, gameInfo, gameVars, levelSettings, initColors = true) {
  let color = "";
  let error = false;
  let event = 0;
  let gameTicks = 0;
  let instrument = "kalimba";
  let h = -1;
  let idx = -1;
  let mode = "";
  let p1 = -1;
  let propName = "";
  const val_array = [];
  let val_bool = false;
  let val_int = 0;
  let val_str = "";
  let validXY = false;
  let volume = 90;
  let w = -1;
  let x = -1;
  let y = -1;

  if (initColors) {
    gameVars.bgcolor = null;
    gameVars.bgcolor = [];
    gameVars.fgcolor = null;
    gameVars.fgcolor = [];
  }
  for (let i = 0; i < levelSettings.length; i++) {
    const setting = levelSettings[i];
    p1 = setting.indexOf(":");
    if (p1 >= 0) {
      const name = setting.slice(0, p1).toLowerCase().trim();
      propName = name; // Can be only used for properties that contain no uppercase characters
      if (propName.startsWith("$")) {
        propName = propName.slice(1);
      }
      const value = setting.slice(p1 + 1).trim();
      const values = setting.slice(p1 + 1).split(",").map(value => value.trim());
      const valuesLowerCase = values.map(value => value.toLowerCase());
      if (values.length >= 2) {
        x = tryParseInt(values[0], -1);
        y = tryParseInt(values[1], -1);
        validXY = ((x >= 0) && (y >= 0) && (x < gameData[0].length) && (y < gameData.length));
      }
      switch (name) {
        case "$activesides": {
          if (values.length < 3 || !validXY) {
            break;
          }
          let sides = [];
          for (let side = 2; side < values.length; side++) {
            if (side !== "none") {
              sides.push(values[side]);
            }
          }
          setProp(gameData, gameInfo, x, y, "activeSides", sides, false);
          break;
        }
        case "$addnotes":
          if (values.length < 3 || !validXY) {
            break;
          }
          idx = findElementByCoordinates(x, y, gameInfo.musicBoxes);
          if (idx >= 0) {
            gameInfo.musicBoxes[idx].noteIndex = 0;
            for (let note = 2; note < values.length; note++) {
              gameInfo.musicBoxes[idx].notes.push(values[note]);
            }
          }
          break;
        case "$answer":
        case "$color1":
        case "$color2":
        case "$color3":
        case "$condition":
        case "$event":
        case "$text":
        case "$value":
          val_str = getStringAfterCoordinates(value);
          if (values.length < 3 || !validXY) {
            break;
          }
          setProp(gameData, gameInfo, x, y, propName, val_str, false);
          break;
        case "$answerballmode":
        case "$conveyorbeltmode":
        case "$detectormode":
        case "$disappearingstonemode":
        case "$flamethrowermode":
        case "$movermode":
        case "$pistonmode":
        case "$pushermode":
        case "$userobjectmode":
          if (values.length !== 3 || !validXY) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "mode", valuesLowerCase[2], false);
          break;
        case "$background":
          if (values.length !== 5) {
            break;
          }
          w = tryParseInt(values[2], -1);
          h = tryParseInt(values[3], -1);
          event = tryParseInt(values[4], -1);
          if ((x >= 0) && (y >= 0) && ((x + w - 1) < backData[0].length) && ((y + h - 1) < backData.length) &&
            ([20, 23, 25, 80, 90, 137, 258].includes(event))) {
            for (let posY = y; posY < (y + h); posY++) {
              for (let posX = x; posX < (x + w); posX++) {
                backData[posY][posX] = event;
              }
            }
          }
          break;
        case "$bgcolor":
        case "$fgcolor":
          if (values.length !== 5) {
            break;
          }
          w = tryParseInt(values[2], -1);
          h = tryParseInt(values[3], -1);
          color = values[4];
          if ((x >= 0) && (y >= 0) && (w > 0) && (h > 0) && (color !== "")) {
            if (name === "$bgcolor") {
              gameVars.bgcolor.push({ x, y, w, h, color });
            } else {
              gameVars.fgcolor.push({ x, y, w, h, color });
            }
          }
          break;
        case "$canfall":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "canFall", valuesLowerCase[2] === "yes", false);
          break;
        case "$canjumphigh":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "canJumpHigh", valuesLowerCase[2] === "yes", false);
          break;
        case "$changer":
          if (values.length !== 5 || !validXY) {
            break;
          }
          idx = findElementByCoordinates(x, y, gameInfo.changers);
          if (idx >= 0) {
            switch (valuesLowerCase[2]) {
              case "no":
                gameInfo.changers[idx].horizontal = false;
                break;
              case "yes":
                gameInfo.changers[idx].horizontal = true;
                break;
              default:
                break;
            }
            gameInfo.changers[idx].color1 = valuesLowerCase[3];
            gameInfo.changers[idx].color2 = valuesLowerCase[4];
          }
          break;
        case "$color":
          if (values.length !== 2) {
            break;
          }
          if (["elevator", "elevatorarrow", "water"].includes(valuesLowerCase[0])) {
            color = valuesLowerCase[1];
            switch (valuesLowerCase[0]) {
              case "elevator":
                gameVars.colorElevator = color;
                break;
              case "elevatorarrow":
                gameVars.colorElevatorArrow = color;
                break;
              case "water":
                gameVars.colorWater = color;
                break;
              default:
                break;
            }
          }
          break;
        case "$combustible":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "combustible", valuesLowerCase[2] === "yes", false);
          break;
        case "$darkpercentage":
          if (values.length !== 1) {
            break;
          }
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 100)) {
            gameVars.darkPercentage = val_int;
          }
          break;
        case "$delifnearsameid":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "delIfNearSameId", valuesLowerCase[2] === "yes", false);
          break;
        case "$direction":
          if (values.length !== 3 || !validXY) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "direction", valuesLowerCase[2], false);
          break;
        case "$display":
          if (values.length !== 3 || !validXY) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "display", valuesLowerCase[2], false);
          break;
        case "$displaysize":
          w = tryParseInt(values[0], -1);
          h = tryParseInt(values[1], -1);
          if ((w >= 10) && (h >= 10)) {
            gameVars.displaySize.columns = w;
            gameVars.displaySize.rows = h;
          }
          break;
        case "$electricitymode":
          if (electricityModes().includes(values[0])) {
            gameInfo.electricityMode = values[0];
          }
          break;
        case "$extra":
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 1)) {
            gameVars.extra = val_int;
          }
          break;
        case "$eyeoffsetx":
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "eyeOffsetX", val_int, false);
          break;
        case "$eyeoffsety":
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "eyeOffsetY", val_int, false);
          break;
        case "$eyepercentage":
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "eyePercentage", val_int, false);
          break;
        case "$fins":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          if ((val_int >= 1) && (val_int <= tropicalFishFinVariations)) {
            idx = findElementByCoordinates(x, y, gameInfo.tropicalFish);
            if (idx >= 0) {
              gameInfo.tropicalFish[idx].fins = val_int;
            }
          }
          break;
        case "$gameovermode":
          if (values.length !== 3 || !validXY) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "gameOverMode", valuesLowerCase[2], false);
          break;
        case "$gameticks":
          if (values.length !== 2) {
            break;
          }
          gameTicks = tryParseInt(values[1], -1);
          if ((gameTicks >= 1) || ((gameTicks >= 0) && ["mover", "tropicalfish"].includes(valuesLowerCase[0]))) {
            switch (valuesLowerCase[0]) {
              case "brownball":
                gameVars.brownCountTo = gameTicks;
                break;
              case "conveyorbelt":
                gameVars.conveyorBeltCountTo = gameTicks;
                break;
              case "disappearingstone":
                gameVars.disappearingStonesCountTo = gameTicks;
                break;
              case "elevator":
                gameVars.elevatorCountTo = gameTicks;
                break;
              case "fish":
                gameVars.fishCountTo = gameTicks;
                break;
              case "ice":
                gameVars.iceCountTo = gameTicks;
                break;
              case "lava":
                gameVars.lavaCountTo = gameTicks;
                break;
              case "message":
                gameVars.messageTicks = gameTicks;
                break;
              case "mover":
                gameVars.moverCountTo = gameTicks;
                break;
              case "phaseability":
                gameVars.phaseTicks = gameTicks;
                break;
              case "pinkball":
                gameVars.pinkCountTo = gameTicks;
                break;
              case "piston":
                gameVars.pistonsRepeatFastModeCountTo = gameTicks;
                break;
              case "pusher":
                gameVars.pushersCountTo = gameTicks;
                break;
              case "timebomb":
                gameVars.timeBombsTime = gameTicks;
                break;
              case "tropicalfish":
                gameVars.tropicalFishCountToOverride = gameTicks;
                break;
              case "userobject":
                gameVars.userObjectCountTo = gameTicks;
                break;
              case "yellowball":
                gameVars.yellowCountTo = gameTicks;
                break;
              case "yellowslowdowner":
                gameVars.yellowSlowdownerDurationTicks = gameTicks;
                break;
              default:
                break;
            }
          }
          break;
        case "$gameticksxy":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "gameTicks", val_int, false);
          break;
        case "$group":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "group", val_int, false);
          break;
        case "$group2":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "group2", val_int, false);
          break;
        case "$has":
          switch (valuesLowerCase[0]) {
            case "nothing":
              gameInfo.hasBrownBall = false;
              gameInfo.hasCoilSpring = false;
              gameInfo.hasDivingGlasses = false;
              gameInfo.hasFishFood = false;
              gameInfo.hasFreezeGun = false;
              gameInfo.hasKey = false;
              gameInfo.hasBlueKey = false;
              gameInfo.hasGreenKey = false;
              gameInfo.hasPinkKey = false;
              gameInfo.hasPurpleKey = false;
              gameInfo.hasRedKey = false;
              gameInfo.hasWhiteKey = false;
              gameInfo.hasYellowKey = false;
              gameInfo.hasLadder = false;
              gameInfo.hasLightBlueBall = false;
              gameInfo.hasOrangeBall = false;
              gameInfo.hasPickaxe = false;
              gameInfo.hasPinkBall = false;
              gameInfo.hasPropeller = false;
              gameInfo.hasPurpleBall = false;
              gameInfo.hasRedBall = false;
              gameInfo.hasSelfDestructingTeleportsCreator = false;
              gameInfo.hasShrinker = false;
              gameInfo.hasTelekineticPower = false;
              gameInfo.hasTeleportsCreator = false;
              gameInfo.hasWeakStone = false;
              gameInfo.hasWhiteBall = false;
              gameInfo.hasYellowBall = false;
              break;
            case "brownball":
              gameInfo.hasBrownBall = true;
              break;
            case "coilspring":
              gameInfo.hasCoilSpring = true;
              break;
            case "divingglasses":
              gameInfo.hasDivingGlasses = true;
              break;
            case "fishfood":
              gameInfo.hasFishFood = true;
              break;
            case "freezegun":
              gameInfo.hasFreezeGun = true;
              break;
            case "key":
              gameInfo.hasKey = true;
              break;
            case "bluekey":
              gameInfo.hasBlueKey = true;
              break;
            case "greenkey":
              gameInfo.hasGreenKey = true;
              break;
            case "pinkkey":
              gameInfo.hasPinkKey = true;
              break;
            case "purplekey":
              gameInfo.hasPurpleKey = true;
              break;
            case "redkey":
              gameInfo.hasRedKey = true;
              break;
            case "whitekey":
              gameInfo.hasWhiteKey = true;
              break;
            case "yellowkey":
              gameInfo.hasYellowKey = true;
              break;
            case "ladder":
              gameInfo.hasLadder = true;
              break;
            case "lightblueball":
              gameInfo.hasLightBlueBall = true;
              break;
            case "orangeball":
              gameInfo.hasOrangeBall = true;
              break;
            case "pickaxe":
              gameInfo.hasPickaxe = true;
              break;
            case "pinkball":
              gameInfo.hasPinkBall = true;
              break;
            case "propeller":
              gameInfo.hasPropeller = true;
              break;
            case "purpleball":
              gameInfo.hasPurpleBall = true;
              break;
            case "redball":
              gameInfo.hasRedBall = true;
              break;
            case "selfdestructingteleportscreator":
              gameInfo.hasSelfDestructingTeleportsCreator = true;
              break;
            case "shrinker":
              gameInfo.hasShrinker = true;
              break;
            case "telekineticpower":
              gameInfo.hasTelekineticPower = true;
              break;
            case "teleportscreator":
              gameInfo.hasTeleportsCreator = true;
              break;
            case "weakstone":
              gameInfo.hasWeakStone = true;
              break;
            case "whiteball":
              gameInfo.hasWhiteBall = true;
              break;
            case "yellowball":
              gameInfo.hasYellowBall = true;
              break;
            default:
              break;
          }
          break;
        case "$hint":
          gameVars.hint = value;
          break;
        case "$icemeltsfromambienttemperature":
          if (values.length !== 1) {
            break;
          }
          switch (valuesLowerCase[0]) {
            case "no":
              gameVars.iceMeltsFromAmbientTemperature = false;
              break;
            case "yes":
              gameVars.iceMeltsFromAmbientTemperature = true;
              break;
            default:
              break;
          }
          break;
        case "$id":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "id", val_int, false);
          break;
        case "$ignorepattern":
          if (values.length !== 4) {
            break;
          }
          w = tryParseInt(values[2], -1);
          h = tryParseInt(values[3], -1);
          if ((x >= 0) && (y >= 0) && (w > 0) && (h > 0)) {
            gameVars.ignorePattern.push({ x, y, w, h })
          }
          break;
        case "$instrument":
          if (values.length < 4 || !validXY) {
            break;
          }
          instrument = valuesLowerCase[2];
          volume = tryParseInt(values[3], -1);
          if ((volume >= 0) && (volume <= 100)) {
            idx = findElementByCoordinates(x, y, gameInfo.musicBoxes);
            if (idx >= 0) {
              gameInfo.musicBoxes[idx].instrument = instrument;
              gameInfo.musicBoxes[idx].volume = volume;
            }
          }
          break;
        case "$inverted":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "inverted", valuesLowerCase[2] === "yes", false);
          break;
        case "$lavacanmove":
          if (values.length !== 1) {
            break;
          }
          switch (valuesLowerCase[0]) {
            case "no":
              gameVars.lavaCanMove = false;
              break;
            case "yes":
              gameVars.lavaCanMove = true;
              break;
            default:
              break;
          }
          break;
        case "$lockeddoorcolor":
          setProp(gameData, gameInfo, x, y, "color", valuesLowerCase[2], false);
          break;
        case "$maxdistx":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          if (val_int >= 0) {
            idx = findElementByCoordinates(x, y, gameInfo.redFish);
            if (idx >= 0) {
              gameInfo.redFish[idx].maxDistX = val_int;
            } else {
              idx = findElementByCoordinates(x, y, gameInfo.tropicalFish);
              if (idx >= 0) {
                gameInfo.tropicalFish[idx].maxDistX = val_int;
              }
            }
          }
          break;
        case "$message":
          gameVars.messageCounter = 0;
          gameVars.message = value;
          break;
        case "$messagebackground":
          if (values.length !== 1) {
            break;
          }
          gameVars.messageBackground = valuesLowerCase[0];
          break;
        case "$messageborder":
          if (values.length !== 1) {
            break;
          }
          gameVars.messageBorder = valuesLowerCase[0];
          break;
        case "$messagecolor":
          if (values.length !== 1) {
            break;
          }
          gameVars.messageColor = valuesLowerCase[0];
          break;
        case "$messageposition":
          if (values.length !== 1) {
            break;
          }
          gameVars.messagePosition = valuesLowerCase[0];
          break;
        case "$movable":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "movable", valuesLowerCase[2] === "yes", false);
          break;
        case "$musicbox":
          if (values.length !== 4 || !validXY) {
            break;
          }
          mode = valuesLowerCase[2];
          gameTicks = tryParseInt(values[3], -1);
          if (musicBoxModes().includes(mode) && (gameTicks >= 1) && (gameTicks <= 100)) {
            idx = findElementByCoordinates(x, y, gameInfo.musicBoxes);
            if (idx >= 0) {
              gameInfo.musicBoxes[idx].mode = mode;
              gameInfo.musicBoxes[idx].delay = gameTicks;
            }
          }
          break;
        case "$noteoverride":
          if (values.length !== 3 || !validXY) {
            break;
          }
          idx = findElementByCoordinates(x, y, gameInfo.musicBoxes);
          if (idx >= 0) {
            gameInfo.musicBoxes[idx].noteOverride = values[2];
          }
          break;
        case "$notes":
          if (values.length < 3 || !validXY) {
            break;
          }
          idx = findElementByCoordinates(x, y, gameInfo.musicBoxes);
          if (idx >= 0) {
            gameInfo.musicBoxes[idx].notes.length = 0;
            gameInfo.musicBoxes[idx].noteIndex = 0;
            for (let note = 2; note < values.length; note++) {
              gameInfo.musicBoxes[idx].notes.push(values[note]);
            }
          }
          break;
        case "$octaves":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          if ((val_int >= 1) && (val_int <= 2)) {
            changeMusicBoxProperty(gameInfo, x, y, "octaves", val_int);
          }
          break;
        case "$onecommand":
        case "$onetime":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, name === "$onetime" ? "oneTime" : "oneCommand", valuesLowerCase[2] === "yes", false);
          break;
        case "$palette":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          if ((val_int >= 1) && (val_int <= tropicalFishPalettes)) {
            idx = findElementByCoordinates(x, y, gameInfo.tropicalFish);
            if (idx >= 0) {
              gameInfo.tropicalFish[idx].palette = val_int;
            }
          }
          if ((idx < 0) && (val_int >= 1) && (val_int <= seaAnemonesPalettes)) {
            idx = findElementByCoordinates(x, y, gameInfo.seaAnemones);
            if (idx >= 0) {
              gameInfo.seaAnemones[idx].palette = val_int;
            }
          }
          break;
        case "$parameters":
          idx = findElementByCoordinates(x, y, gameInfo.userObjects);
          if (idx >= 0) {
            error = false;
            setArray(val_array, []);
            for (let value = 2; value < values.length; value++) {
              val_int = tryParseInt(values[value], -1);
              if (val_int >= 0 & val_int <= 100) {
                val_array.push(val_int);
              } else {
                error = true;
              }
            }
            if (!error) {
              setArray(gameInfo.userObjects[idx].parameters, val_array);
            }
          }
          break;
        case "$part":
          if (values.length !== 3 || !validXY) {
            break;
          }
          if (["top", "middle", "bottom"].includes(valuesLowerCase[2])) {
            changeMusicBoxProperty(gameInfo, x, y, "part", valuesLowerCase[2]);
          }
          break;
        case "$pattern":
          if (values.length < 3 || !validXY) {
            break;
          }
          idx = findElementByCoordinates(x, y, gameInfo.disappearingStones);
          if (idx >= 0) {
            gameInfo.disappearingStones[idx].pattern.length = 0;
            gameInfo.disappearingStones[idx].patternIndex = 0;
            for (let value = 2; value < values.length; value++) {
              gameInfo.disappearingStones[idx].pattern.push(tryParseInt(values[value], 1));
            }
          }
          break;
        case "$plantsswayamount":
          if (values.length !== 1) {
            break;
          }
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 100)) {
            gameVars.plantsSwayAmount = val_int;
          }
          break;
        case "$plantsswayspeed":
          if (values.length !== 1) {
            break;
          }
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 100)) {
            gameVars.plantsSwaySpeed = val_int;
          }
          break;
        case "$playercanmovestones":
          if (values.length !== 1) {
            break;
          }
          switch (valuesLowerCase[0]) {
            case "no":
              gameInfo.playerCanMoveStones = false;
              break;
            case "yes":
              gameInfo.playerCanMoveStones = true;
              break;
            default:
              break;
          }
          break;
        case "$pupilpercentage":
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "pupilPercentage", val_int, false);
          break;
        case "$question":
          val_str = getStringAfterCoordinates(value);
          if (validXY && (val_str !== "")) {
            setProp(gameData, gameInfo, x, y, "question", val_str, false);
          }
          break;
        case "$randomchance":
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "randomChance", val_int, false);
          break;
        case "$range":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "range", val_int, false);
          break;
        case "$redballdisplayoverride":
          gameVars.redBallDisplayOverride = value;
          break;
        case "$repeat":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "repeat", valuesLowerCase[2] === "yes", false);
          break;
        case "$restorepoint":
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 1)) {
            gameVars.restorePoint = val_int;
          }
          break;
        case "$seaanemonesswayamount":
          if (values.length !== 1) {
            break;
          }
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 100)) {
            gameVars.seaAnemonesSwayAmount = val_int;
          }
          break;
        case "$seaanemonesswayspeed":
          if (values.length !== 1) {
            break;
          }
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= 100)) {
            gameVars.seaAnemonesSwaySpeed = val_int;
          }
          break;
        case "$sequence":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "sequence", valuesLowerCase[2] === "yes", false);
          break;
        case "$shape":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          changeShape(gameInfo, x, y, false, val_int);
          break;
        case "$sound":
          if (values.length !== 2) {
            break;
          }
          event = valuesLowerCase[0];
          val_bool = (valuesLowerCase[1] === "yes");
          switch (event) {
            case "burninginlava":
              gameVars.soundBurningInLava = val_bool;
              break;
            case "eating":
              gameVars.soundEating = val_bool;
              break;
            case "openingdoor":
              gameVars.soundOpeningDoor = val_bool;
              break;
            default:
              break;
          }
          break;
        case "$spikeballlookslikestone":
          if (values.length !== 1) {
            break;
          }
          switch (valuesLowerCase[0]) {
            case "no":
              gameInfo.spikeBallLooksLikeStone = false;
              break;
            case "yes":
              gameInfo.spikeBallLooksLikeStone = true;
              break;
            default:
              break;
          }
          break;
        case "$startlevelmessage":
          gameVars.startlevelmessage = value;
          break;
        case "$stepspermeasure":
          val_int = tryParseInt(values[2], -1);
          if (val_int >= 2) {
            changeMusicBoxProperty(gameInfo, x, y, "stepspermeasure", val_int);
          }
          break;
        case "$sticky":
          if (values.length !== 3 || !validXY || !isYesOrNo(valuesLowerCase[2])) {
            break;
          }
          setProp(gameData, gameInfo, x, y, "sticky", valuesLowerCase[2] === "yes", false);
          break;
        case "$stonepattern":
          val_int = tryParseInt(values[0], -1);
          if ((val_int >= 0) && (val_int <= maxStonePatterns)) {
            gameVars.stonePattern = val_int;
          }
          break;
        case "$stripes":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "stripes", val_int, false);
          break;
        case "$swapleftright":
          if (values.length !== 1) {
            break;
          }
          switch (valuesLowerCase[0]) {
            case "no":
              gameVars.swapLeftRight = false;
              break;
            case "yes":
              gameVars.swapLeftRight = true;
              break;
            default:
              break;
          }
          break;
        case "$tail":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          if ((val_int >= 1) && (val_int <= tropicalFishTails)) {
            idx = findElementByCoordinates(x, y, gameInfo.tropicalFish);
            if (idx >= 0) {
              gameInfo.tropicalFish[idx].tail = val_int;
            }
          }
          break;
        case "$tailstripes":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "tailStripes", val_int, false);
          break;
        case "$target":
          if (values.length !== 3 || !validXY) {
            break;
          }
          setProp(gameData, gameInfo, x, y, propName, valuesLowerCase[2], false);
          break;
        case "$targetx":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "targetX", val_int, false);
          break;
        case "$targety":
          if (values.length !== 3 || !validXY) {
            break;
          }
          val_int = tryParseInt(values[2], -1);
          setProp(gameData, gameInfo, x, y, "targetY", val_int, false);
          break;
        case "$twoblueconnected":
          if (values.length !== 1) {
            break;
          }
          switch (valuesLowerCase[0]) {
            case "no":
              gameInfo.twoBlueConnected = false;
              break;
            case "yes":
              gameInfo.twoBlueConnected = true;
              break;
            default:
              break;
          }
          break;
        case "$userint1":
        case "$userint2":
        case "$userint3":
        case "$userint4":
          val_int = tryParseInt(value, null);
          if (val_int !== null) {
            gameVars[`userInt${name.slice(name.length - 1)}`] = val_int;
          }
          break;
        case "$userkey1":
          gameInfo.userKey1 = value;
          break;
        case "$userkey2":
          gameInfo.userKey2 = value;
          break;
        case "$whiteballdisplayoverride":
          gameVars.whiteBallDisplayOverride = value;
          break;
        default:
          break;
      }
    }
  }
}

export function numberOfLevels() {
  let n = 0;
  n += (series1End - series1Start) + 1;
  n += (series2End - series2Start) + 1;
  n += (series3End - series3Start) + 1;
  n += (seriesSmallEnd - seriesSmallStart) + 1;
  n += (seriesEasy1End - seriesEasy1Start) + 1;
  n += (seriesExtremeEnd - seriesExtremeStart) + 1;
  n += (seriesMusic1End - seriesMusic1Start) + 1;
  n += (seriesSecretEnd - seriesSecretStart) + 1;
  n += (hiddenMiniSeries1End - hiddenMiniSeries1Start) + 1;
  // Extra
  n += (series4End - series4Start) + 1;
  n += (series5End - series5Start) + 1;
  n += (series6End - series6Start) + 1;
  n += (seriesEasy2End - seriesEasy2Start) + 1;
  n += (seriesMusic2End - seriesMusic2Start) + 1;
  n += (seriesMathEnd - seriesMathStart) + 1;
  n += (seriesLanguageEnd - seriesLanguageStart) + 1;
  n += (seriesFishEnd - seriesFishStart) + 1;
  n += (seriesProgrammingEnd - seriesProgrammingStart) + 1;
  n += (seriesAnnoyingEnd - seriesAnnoyingStart) + 1;
  n += (seriesPatternsEnd - seriesPatternsStart) + 1;
  n += (seriesGhostsEnd - seriesGhostsStart) + 1;
  return n;
}

function settingNr(index) {
  return `Setting ${index + 1}: `;
}

export function updateGameInfo(gameData, gameInfo) {
  let idx = -1;
  let nBlueBalls = 0;

  gameInfo.blueBall1.x = -1;
  gameInfo.blueBall1.y = -1;
  gameInfo.blueBall2.x = -1;
  gameInfo.blueBall2.y = -1;
  gameInfo.levelCanHaveSpikeBalls = false;
  for (let i = gameData.length - 1; i >= 0; i--) {
    const n = gameData[i].length;
    for (let j = 0; j < n; j++) {
      const gd = gameData[i][j];
      switch (gd) {
        case 2:
          if ((gameInfo.blueBall1.x === -1) && (gameInfo.blueBall1.y === -1)) {
            gameInfo.blueBall1.x = j;
            gameInfo.blueBall1.y = i;
          } else if ((gameInfo.blueBall2.x === -1) && (gameInfo.blueBall2.y === -1)) {
            gameInfo.blueBall2.x = j;
            gameInfo.blueBall2.y = i;
          }
          nBlueBalls++;
          if (nBlueBalls > 2) {
            gameData[i][j] = 0;
            nBlueBalls--;
          }
          break;
        case 244:
          idx = findElementByCoordinates(j, i, gameInfo.changers);
          if (idx >= 0) {
            if (gameInfo.changers[idx].color1 === "spike" || gameInfo.changers[idx].color2 === "spike") {
              gameInfo.levelCanHaveSpikeBalls = true;
            }
          }
          break;
        case 256:
          gameInfo.levelCanHaveSpikeBalls = true;
          break;
        default:
          break;
      }
    }
  }

  gameInfo.twoBlue = (nBlueBalls === 2);
  gameInfo.blueBall = gameInfo.blueBall1;
}




