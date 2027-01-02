import { useContext, useRef, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useModal } from "./useModal.js";
import { ModalContext } from "./ModalContext";

import { actionKeys, actionList, hasAction } from "../actions.js";
import { addObject, removeObject } from "../addRemoveObject.js";
import {
  changeChangerColors,
  changeCommand,
  changeIntelligence,
  changeMessage,
  changePalette,
  changeShape,
  changeStyle,
  dropObject,
  jump,
  jumpLeftOrRight,
  moveDiagonal,
  moveLeft,
  moveObjects,
  moveRight,
  pushObject,
  stringArrayToNumberArray,
  zeroArray,
  findElementByCoordinates,
  getGameDataValue,
} from "../balUtils.js";
import { changerColors } from "../changers.js";
import { codeToNumber, getFredCode, numberToCode, secretSeriesCodePart, stringToCode } from "../codes.js";
import {
  changeColor, changeColors, deleteColorsAtColumn, deleteColorAtPosition, deleteColorsAtRow, deleteColors,
  isValidCanvasColor, insertColorsAtColumn, insertColorsAtRow, moveColor
} from "../colorUtils.js";
import { copyCell, fixScroll, loadCellForUndo, menuToNumber, saveCellForUndo } from "../createLevelMode.js";
import { detectorMaxRange } from "../detectors.js";
import { changeDisplay } from "../display.js";
import { drawLevel } from "../drawLevel.js";
import { exportLevel, importLevel } from "../files.js";
import { feedFish } from "../fishFood.js";
import { flamethrowerMaxRange } from "../flamethrowers.js";
import { freezeWater } from "../freeze.js";
import { getGameInfo, getInfoByCoordinates, initGameInfo, initGameVars, switchPlayer } from "../gameInfo.js";
import { checkGameOver } from "../gameOver.js";
import { globalVars, resetTime } from "../glob.js";
import { deleteIfLava } from "../lava.js";
import { addSolvedLevels, checkSettings, displayLevelNumber, firstOfSeries, fixLevel, getLevel, getAllLevels, getSecretStart, getRandomLevel, loadLevelSettings, numberOfLevels, updateGameInfo } from "../levels.js";
import { checkMagnets } from "../magnets.js";
import { clearMemory, loadFromMemory, memoryIsEmpty, saveToMemory } from "../memory.js";
import { changeMoverInverted } from "../movers.js";
import { closeAudio, getAudioContext, instruments } from "../music.js";
import { changeMusicBoxProperty, checkMusicBoxes, clearPlayedNotes, fixDoors, transposeMusicBox } from "../musicBoxes.js";
import { changePistonInverted, changePistonSticky, checkPistonsTriggers, updatePistons } from "../pistons.js";
import { exportProgress, importProgress, initDB, loadProgress, progressLevel, saveProgress, solvedLevels } from "../progress.js";
import { setProp } from "../props.js";
import { gameScheduler, schedulerTime } from "../scheduler.js";
import {
  changeIgnoreByArea, changeIgnoreByCell, deleteIgnoreAtColumn, deleteIgnoreAtRow, insertIgnoreAtColumn,
  insertIgnoreAtRow, maxStonePatterns, moveIgnore
} from "../stonePatterns.js";
import { rotateArea } from "../rotateGame.js";
import { startSchedulers, stopSchedulers } from "../schedulerState.js";
import { deleteIfSeaAnemone } from "../seaAnemone.js";
import { getSettings, loadSettings, saveSettings, setSettings, settings } from "../settings.js";
import { shrinkObject } from "../shrink.js";
import { playSound } from "../sound.js";
import { loadImage } from "../stonePatterns.js";
import { moveObjectWithTelekineticPower } from "../telekinesis.js/";
import { createTeleports, deleteIfPurpleTeleport } from "../teleports.js";
import { setTimeBombsTime } from "../timeBombs.js";
import { changeFins, changeStripes, changeTail, changeTailStripes, presetTropicalFish } from "../tropicalFish.js";
import { onlyOneIsTrue, removeChar, reverseString, setArray, tryParseInt } from "../utils.js";

import imgFreezeGun from "../Images/freeze_gun.svg";
import imgMusicNote from "../Images/music_note.svg";
import imgPattern from "../Images/pattern.png";
import imgRedFishLeft from "../Images/red_fish_left.png";
import imgRedFishRight from "../Images/red_fish_right.png";
import imgSlowDownYellow from "../Images/slow_down_yellow.png";
import actionButton from "../Images/action_button.png";
import arrowDown from "../Images/arrow_down.svg";
import arrowDownLeft from "../Images/arrow_down_left.svg";
import arrowDownRight from "../Images/arrow_down_right.svg";
import arrowLeft from "../Images/arrow_left.svg";
import arrowRight from "../Images/arrow_right.svg";
import arrowUp from "../Images/arrow_up.svg";
import arrowUpLeft from "../Images/arrow_up_left.svg";
import arrowUpRight from "../Images/arrow_up_right.svg";
import selectButton from "../Images/select_button.png";
import { changeGravity, changeParameter, changeParameters, presetUserObject, userObjectMaxRange } from "../userObjects.js";
import { loadMusicFonts } from "../musicFonts.js";
import { inWater } from "../water.js";

const msgAtLeastFiveColumns = "There must be at least 5 columns.";
const msgAtLeastFiveRows = "There must be at least 5 rows.";
const msgNoCellSelected = "There is no cell selected. Hold the Shift button and click on a cell to select a cell.";

let dropPressed = false;
let kPressed = false;
let createLevelAnswer = "";
let createLevelBallsPages = 2;
let createLevelCanFall = false;
let createLevelCanJumpHigh = false;
let createLevelCanSwim = false;
let createLevelChangerColors = "";
let createLevelColor = "";
let createLevelColors = ["stone", "stone", "stone"];
let createLevelColorPages = 2;
let createLevelCombustible = false;
let createLevelCommand = "";
let createLevelCondition = "";
let createLevelDelIfNearSameId = false;
let createLevelDetectorPages = 2;
let createLevelDirection = "";
let createLevelEdit = false;
let createLevelElecDie = false;
let createLevelEvent = "";
let createLevelGameOverMode = "";
let createLevelGroup2 = 0;
let createLevelId = 1;
let createLevelInstrument = "xylophone";
let createLevelMenu = -1;
let createLevelMenuPages = 2;
let createLevelMessage = "";
let createLevelTarget = "";
let createLevelMode = "";
let createLevelMovable = false;
let createLevelMovableByForce = false;
let createLevelObject = -1;
let createLevelOneCommand = false;
let createLevelOneTime = false;
let createLevelParameters = [];
let createLevelQuestion = "";
let createLevelQuestionStyle = "";
let createLevelRandomChance = 0;
let createLevelRange = 1;
let createLevelRaster = false;
let createLevelRepeat = false;
let createLevelSelectedCell = null;
let createLevelSequence = false;
let createLevelSides = null;
let createLevelSpikeDie = false;
let createLevelStepsPerMeasure = 8;
let createLevelStonesPages = 2;
let createLevelTicks = -1;
let createLevelTranspose = 0;
let createLevelUserObjectPagesA = 3;
let createLevelUserObjectPagesB = 4;
let createLevelVolume = 90;
let createLevelWaterDie = false;
let createLevelWaterPages = 2;
let ctx;
let ignoreGravity = true;
let initialized = false;
let lastSetting = "";
let modalOpen = false;
let redoPossible = false;
let undoBuffer = [];

let gameData = [];
let backData = [];
let gameInfo = {};
initGameInfo(gameInfo);
let gameVars = {};
initGameVars(gameVars);
setTimeBombsTime(gameVars.timeBombsTime);

let gameDataMenu = [];
let backDataMenu = [];
let gameInfoMenu = {};
initGameInfo(gameInfoMenu);
let gameVarsMenu = {};
initGameVars(gameVarsMenu);

function BalPage() {
  const navigate = useNavigate();
  const { showMessage, showConfirm, showInput, showInputNotes, showSelect, showSelect2 } = useModal();
  const { modalState } = useContext(ModalContext);

  const actionButtonRef = useRef(null);
  const addRows = useRef(null);
  const addColumns = useRef(null);
  const arrowButtonDownLeft = useRef(null);
  const arrowButtonDownRight = useRef(null);
  const arrowButtonUpLeft = useRef(null);
  const arrowButtonUpRight = useRef(null);
  const cbArrowButtons = useRef(null);
  const cbCreateLevel = useRef(null);
  const cbMusic = useRef(null);
  const cbQuestions = useRef(null);
  const cbSound = useRef(null);
  const cbUseBrowserAudioValues = useRef(null);
  const createLevelCanvas = useRef(null);
  const deleteColumn = useRef(null);
  const deleteRow = useRef(null);
  const elementFreezeGun = useRef(null);
  const elementGameButtons = useRef(null);
  const elementMusicNote = useRef(null);
  const elementPattern = useRef(null);

  const elementRedFishLeft = useRef(null);
  const elementRedFishRight = useRef(null);
  const elementSlowDownYellow = useRef(null);
  const exportProgressRef = useRef(null);
  const gameCanvas = useRef(null);
  const importProgressRef = useRef(null);
  const insertColumn = useRef(null);
  const insertRow = useRef(null);
  const levelSetting = useRef(null);
  const loadLevel = useRef(null);
  const loadRandom = useRef(null);
  const newLevel = useRef(null);
  const overview = useRef(null);
  const redo = useRef(null);
  const tryAgainButton = useRef(null);
  const undo = useRef(null);
  const [green, setGreen] = useState(0);
  const [progressText, setProgressText] = useState("");

  const modalStateRef = useRef(null);

  useEffect(() => {
    modalStateRef.current = modalState; // update ref whenever modal changes
    modalOpen = (modalStateRef.current !== null);
  }, [modalState]);

  useEffect(() => {
    const handleKeyDownEvent = (e) => {
      if (modalStateRef.current) return; // Ignore when modal is open

      handleKeyDown1(e);
    };

    document.addEventListener("keydown", handleKeyDownEvent);
    return () => document.removeEventListener("keydown", handleKeyDownEvent);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function runGameScheduler(checkAll = true) {
    let saveBrownBall = false;
    let saveCoilSpring = false;
    let saveDivingGlasses = false;
    let saveFreezeGun = false;
    let saveKey = false;
    let saveBlueKey = false;
    let saveGreenKey = false;
    let savePinkKey = false;
    let savePurpleKey = false;
    let saveRedKey = false;
    let saveWhiteKey = false;
    let saveYellowKey = false;
    let saveLadder = false;
    let saveLightBlueBall = false;
    let saveOrangeBall = false;
    let savePickaxe = false;
    let savePinkBall = false;
    let savePropeller = false;
    let savePurpleBall = false;
    let saveRedBall = false;
    let saveSelfDestructingTeleportsCreator = false;
    let saveShrinker = false;
    let saveTelekineticPower = false;
    let saveTeleportsCreator = false;
    let saveWeakStone = false;
    let saveWhiteBall = false;
    let saveYellowBall = false;

    function loadItems() {
      gameInfo.hasBrownBall = saveBrownBall;
      gameInfo.hasCoilSpring = saveCoilSpring;
      gameInfo.hasDivingGlasses = saveDivingGlasses;
      gameInfo.hasFreezeGun = saveFreezeGun;
      gameInfo.hasKey = saveKey;
      gameInfo.hasBlueKey = saveBlueKey;
      gameInfo.hasGreenKey = saveGreenKey;
      gameInfo.hasPinkKey = savePinkKey;
      gameInfo.hasPurpleKey = savePurpleKey;
      gameInfo.hasRedKey = saveRedKey;
      gameInfo.hasWhiteKey = saveWhiteKey;
      gameInfo.hasYellowKey = saveYellowKey;
      gameInfo.hasLadder = saveLadder;
      gameInfo.hasLightBlueBall = saveLightBlueBall;
      gameInfo.hasOrangeBall = saveOrangeBall;
      gameInfo.hasPickaxe = savePickaxe;
      gameInfo.hasPinkBall = savePinkBall;
      gameInfo.hasPropeller = savePropeller;
      gameInfo.hasPurpleBall = savePurpleBall;
      gameInfo.hasRedBall = saveRedBall;
      gameInfo.hasSelfDestructingTeleportsCreator = saveSelfDestructingTeleportsCreator;
      gameInfo.hasShrinker = saveShrinker;
      gameInfo.hasTelekineticPower = saveTelekineticPower;
      gameInfo.hasTeleportsCreator = saveTeleportsCreator;
      gameInfo.hasWeakStone = saveWeakStone;
      gameInfo.hasWhiteBall = saveWhiteBall;
      gameInfo.hasYellowBall = saveYellowBall;
    }

    function saveItems() {
      saveBrownBall = gameInfo.hasBrownBall;
      saveCoilSpring = gameInfo.hasCoilSpring;
      saveDivingGlasses = gameInfo.hasDivingGlasses;
      saveFreezeGun = gameInfo.hasFreezeGun;
      saveKey = gameInfo.hasKey;
      saveBlueKey = gameInfo.hasBlueKey;
      saveGreenKey = gameInfo.hasGreenKey;
      savePinkKey = gameInfo.hasPinkKey;
      savePurpleKey = gameInfo.hasPurpleKey;
      saveRedKey = gameInfo.hasRedKey;
      saveWhiteKey = gameInfo.hasWhiteKey;
      saveYellowKey = gameInfo.hasYellowKey;
      saveLadder = gameInfo.hasLadder;
      saveLightBlueBall = gameInfo.hasLightBlueBall;
      saveOrangeBall = gameInfo.hasOrangeBall;
      savePickaxe = gameInfo.hasPickaxe;
      savePinkBall = gameInfo.hasPinkBall;
      savePropeller = gameInfo.hasPropeller;
      savePurpleBall = gameInfo.hasPurpleBall;
      saveRedBall = gameInfo.hasRedBall;
      saveSelfDestructingTeleportsCreator = gameInfo.hasSelfDestructingTeleportsCreator;
      saveShrinker = gameInfo.hasShrinker;
      saveTelekineticPower = gameInfo.hasTelekineticPower;
      saveTeleportsCreator = gameInfo.hasTeleportsCreator;
      saveWeakStone = gameInfo.hasWeakStone;
      saveWhiteBall = gameInfo.hasWhiteBall;
      saveYellowBall = gameInfo.hasYellowBall;
    }

    if (modalOpen || globalVars.createLevel || globalVars.loading || !gameData || !backData || !gameVars || !gameInfo) {
      return;
    }

    if (gameVars.gameOver) {
      await showMessage("GAME OVER!", "You can try again.");
      if ((gameVars.currentLevel === 9999) && !memoryIsEmpty(3)) {
        await handleLoadFromMemory(3);
        clearPlayedNotes();
        fixDoors(gameInfo);
        updateGameInfo(gameData, gameInfo);
        resetTime();
        return;
      } else {
        await initLevel(gameVars.currentLevel);
        return;
      }
    }

    if (gameVars.gameOver || (gameData.length < 2) || (backData.length < 2) ||
      (gameInfo.blueBall.x === -1) || (gameInfo.blueBall.y === -1)) {
      return;
    }
    const info = await gameScheduler(backData, gameData, gameInfo, gameVars, checkAll);
    if (info.gateTravelling) {
      switch (gameVars.gateTravelling) {
        case 1:
          playSound("teleport");
          gameVars.gateTravelling = 2;
          break;
        case 2:
          gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 132;
          clearMemory(0); // Prevent conflicts between two worlds          
          if (globalVars.isInOtherWorld) {
            globalVars.isInOtherWorld = false;
            saveToMemory(gameData, backData, gameInfo, gameVars, 2);
            saveItems();
            await handleLoadFromMemory(1);
            loadItems();
          } else {
            globalVars.isInOtherWorld = true;
            saveToMemory(gameData, backData, gameInfo, gameVars, 1);
            saveItems();
            await handleLoadFromMemory(2);
            loadItems();
          }
          gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 0;
          gameInfo.blueBall.x = gameInfo.travelGate.x;
          gameInfo.blueBall.y = gameInfo.travelGate.y;
          gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 2;
          gameVars.gateTravelling = 0;
          info.updateCanvas = true;
          info.updateGreen = true;
          info.updateLevelNumber = true;
          break;
        default:
          break;
      }
    }

    if (info.playSounds.length > 0) {
      for (let i = 0; i < info.playSounds.length; i++) {
        const snd = info.playSounds[i];
        playSound(snd);
      }
    }
    if (info.updateCanvas) {
      updateGameCanvas();
    }
    if (info.updateGreen) {
      updateGreen();
    }
    if (info.updateLevelNumber) {
      updateProgressText();
    }
  }

  async function runMusicScheduler() {
    if (globalVars.createLevel) {
      return;
    }

    checkMusicBoxes(backData, gameData, gameInfo, gameVars);
  }

  async function hint(gameVars) {
    let msg = "";
    let value = "";

    if (globalVars.createLevel) {
      value = await showInput("Hint", "Enter the hint for this level.", gameVars.hint);
      if (value !== null) {
        gameVars.hint = value.trim();
      }
    } else {
      msg = gameVars.hint;
      if (msg === "") {
        msg = "There is no hint available for this level."
      }
      showMessage("Info", msg);
    }
  }

  async function getFourParameters(parameters) {
    const value = await showInput("Parameters", "Enter 4 values separated by commas.", parameters.join(","));
    if (value === null) {
      return null;
    }
    const values = value.split(",").map(value => value.trim());
    if (values.length !== 4) {
      showMessage("Error", "4 parameters expected");
      return null;
    }
    const result = [];
    for (let i = 0; i < values.length; i++) {
      const val_int = tryParseInt(values[i], -2);
      if (val_int >= -1) {
        result.push(val_int);
      } else {
        showMessage("Error", "Invalid parameter");
        return null;
      }
    }
    return result;
  }

  function checkColor(color) {
    if ((color.toLowerCase() !== "stone") && !isValidCanvasColor(color)) {
      showMessage("Error", "Invalid color");
      return false;
    }
    return true;
  }

  async function clickCode() {
    let code = 0;
    let level = 0;
    let p = -1;
    let s1 = "";
    let s2 = "";

    code = await showInput(reverseString("edoC"), reverseString(".yalp ot tnaw uoy taht level eht rof edoc eht retnE"), "");
    if (code === null) { return }

    code = code.trim();
    p = code.indexOf(",");
    if (code.startsWith("!") && globalVars.uf) {
      showMessage("Info", stringToCode(code.slice(1).trim()));
    } else if (code.startsWith("#") && globalVars.uf) { 
       level = tryParseInt(code.slice(1), -1);
    } else if (p >= 0) {
      s1 = code.slice(0, p).trim();
      s2 = code.slice(p + 1).trim();
      if ((s1.length >= 3) && (s2.length > 0) && (s2 === stringToCode(s1))) {
        globalVars.up = true;
        settings.user = code;
        saveSettings();
      }
    } else if (code.length === 5) {
      level = codeToNumber(code);
    } else {
      if (code === (secretSeriesCodePart(1) + secretSeriesCodePart(2) + secretSeriesCodePart(3))) {
        level = getSecretStart();
      }
    }
    if (level > 0) {
      await initLevel(level);
    }
    if ((code === "") || (code.toLowerCase === reverseString("tuogol"))) {
      globalVars.uf = false;
    }
  }


  async function clickNewLevel(silent = false) {
    const sizes = ["32 x 20 (Landscape)", "20 x 20 (Square)", "15 x 15 (Square)", "10 x 10 (Square)", "5 x 5 (Square)"];
    let level = 9999;
    let value = null;

    if (silent) {
      value = "32 x 20 (Landscape)";
    } else {
      value = await showSelect("New level", "Size", sizes, 0);
    }
    if (value !== null) {
      createLevelSelectedCell = null;
      switch (value) {
        case "32 x 20 (Landscape)":
          level = 9999;
          break;
        case "20 x 20 (Square)":
          level = 9998;
          break;
        case "15 x 15 (Square)":
          level = 9997;
          break;
        case "10 x 10 (Square)":
          level = 9996;
          break;
        case "5 x 5 (Square)":
          level = 9995;
          break;
        default:
          level = 9999;
          break;
      }
      if (!silent) {
        saveUndo("New level", "level");
      }
      globalVars.createLevelZoom = 0;
      await initLevel(level);
      // 9999 has a special meaning
      gameVars.currentLevel = 9999;
      updateProgressText();
    }
  }

  async function clickDeleteColumn() {
    function del() {
      saveUndo("Delete column", "level");
      for (let i = 0; i < gameData.length; i++) {
        removeObject(backData, gameData, gameInfo, createLevelSelectedCell.x, i, true);
        gameData[i].splice(createLevelSelectedCell.x, 1);
        backData[i].splice(createLevelSelectedCell.x, 1);
      }
      deleteColorsAtColumn(gameVars.fgcolor, createLevelSelectedCell.x);
      deleteColorsAtColumn(gameVars.bgcolor, createLevelSelectedCell.x);
      deleteIgnoreAtColumn(gameVars, createLevelSelectedCell.x);
      moveObjects(gameInfo, "deleteColumn", createLevelSelectedCell.x, 0, 0, 0);
      createLevelSelectedCell = null;
      updateGameCanvas();
      updateGreen();
    }

    if (createLevelSelectedCell === null) {
      showMessage("Error", msgNoCellSelected);
    } else if (gameData[0].length <= 5) {
      showMessage("Error", msgAtLeastFiveColumns);
    } else {
      if (getSettings().lessQuestions) {
        del();
      } else {
        const confirm = await showConfirm("Question", "Delete current column?");
        if (confirm === "YES") {
          del();
        }
      }
    }
  }

  async function clickDeleteRow() {
    function del() {
      saveUndo("Delete row", "level");
      for (let i = 0; i < gameData[createLevelSelectedCell.y].length; i++) {
        removeObject(backData, gameData, gameInfo, i, createLevelSelectedCell.y, true);
      }
      gameData.splice(createLevelSelectedCell.y, 1);
      backData.splice(createLevelSelectedCell.y, 1);
      deleteColorsAtRow(gameVars.fgcolor, createLevelSelectedCell.y);
      deleteColorsAtRow(gameVars.bgcolor, createLevelSelectedCell.y);
      deleteIgnoreAtRow(gameVars, createLevelSelectedCell.y);
      moveObjects(gameInfo, "deleteRow", 0, createLevelSelectedCell.y, 0, 0);
      createLevelSelectedCell = null;
      updateGameCanvas();
      updateGreen();
    }

    if (createLevelSelectedCell === null) {
      showMessage("Error", msgNoCellSelected);
    } else if (gameData.length <= 5) {
      showMessage("Error", msgAtLeastFiveRows);
    } else {
      if (getSettings().lessQuestions) {
        del();
      } else {
        const confirm = await showConfirm("Question", "Delete current row?");
        if (confirm === "YES") {
          del();
        }
      }
    }
  }

  async function clickInsertColumn() {
    function ins() {
      saveUndo("Insert column", "level");
      let value = 0;
      let n = gameData.length;
      for (let i = 0; i < n; i++) {
        if ((i === 0) || (i === (n - 1))) {
          value = 1;
        } else {
          value = 0;
        }
        gameData[i].splice(createLevelSelectedCell.x, 0, value);
        backData[i].splice(createLevelSelectedCell.x, 0, 0);
      }
      insertColorsAtColumn(gameVars.fgcolor, createLevelSelectedCell.x);
      insertColorsAtColumn(gameVars.bgcolor, createLevelSelectedCell.x);
      insertIgnoreAtColumn(gameVars, createLevelSelectedCell.x);
      moveObjects(gameInfo, "insertColumn", createLevelSelectedCell.x, 0, 0, 0);
      createLevelSelectedCell = null;
      updateGameCanvas();
      updateGreen();
    }

    if (createLevelSelectedCell === null) {
      showMessage("Error", msgNoCellSelected);
    } else {
      if (getSettings().lessQuestions) {
        ins();
      } else {
        const confirm = await showConfirm("Question", "Insert column before the current column?");
        if (confirm === "YES") {
          ins();
        }
      }
    }
  }

  async function clickAddColumns() {
    let columns = 1;
    const columnsInput = await showInput("Add columns", "Enter the number of columns to add (1-25).", "5");
    if (columnsInput === null) {
      return;
    }
    columns = tryParseInt(columnsInput, -1);
    if ((columns >= 1) && (columns <= 25)) {
      saveUndo("Add columns", "level");
      const newCells = [];
      for (let i = 0; i < columns; i++) {
        newCells.push(0);
      }
      for (let i = 0; i < gameData.length; i++) {
        gameData[i].push(...newCells);
        backData[i].push(...newCells);
      }
      createLevelSelectedCell = null;
      updateGameCanvas();
      updateGreen();
    } else {
      showMessage("Error", "Invalid number of columns");
    }
  }

  async function clickInsertRow() {
    function ins() {
      saveUndo("Insert row", "level");
      let n = gameData[0].length;
      let newRow = [];
      let newRowBackData = [];
      for (let i = 0; i < n; i++) {
        newRowBackData.push(0);
        if ((i === 0) || (i === (n - 1))) {
          newRow.push(1);
        } else {
          newRow.push(0);
        }
      }
      gameData.splice(createLevelSelectedCell.y, 0, newRow);
      backData.splice(createLevelSelectedCell.y, 0, newRowBackData);
      insertColorsAtRow(gameVars.fgcolor, createLevelSelectedCell.y);
      insertColorsAtRow(gameVars.bgcolor, createLevelSelectedCell.y);
      insertIgnoreAtRow(gameVars, createLevelSelectedCell.y);
      moveObjects(gameInfo, "insertRow", 0, createLevelSelectedCell.y, 0, 0);
      createLevelSelectedCell = null;
      updateGameCanvas();
      updateGreen();
    }

    if (createLevelSelectedCell === null) {
      showMessage("Error", msgNoCellSelected);
    } else {
      if (getSettings().lessQuestions) {
        ins();
      } else {
        const confirm = await showConfirm("Question", "Insert row before the current row?");
        if (confirm === "YES") {
          ins();
        }
      }
    }
  }

  async function clickAddRows() {
    let rows = 1;
    const rowsInput = await showInput("Add rows", "Enter the number of rows to add (1-25).", "5");
    if (rowsInput === null) {
      return;
    }
    rows = tryParseInt(rowsInput, -1);
    if ((rows >= 1) && (rows <= 25)) {
      saveUndo("Add rows", "level");
      const columns = gameData[0].length;
      const newRow = [];
      for (let i = 0; i < columns; i++) {
        newRow.push(0);
      }
      for (let i = 0; i < rows; i++) {
        gameData.push([...newRow]);
        backData.push([...newRow]);
      }
      createLevelSelectedCell = null;
      updateGameCanvas();
      updateGreen();
    } else {
      showMessage("Error", "Invalid number of rows");
    }
  }

  async function clickLevelSetting() {
    let checkSettingsResult = "";
    let setting = null;

    setting = await showInput("Level setting", "Enter a setting (example: $gameticks: conveyorbelt, 10).", lastSetting);
    if (setting !== null) {
      if (!setting.startsWith("$")) {
        setting = "$" + setting;
      }
      lastSetting = setting;
      checkSettingsResult = checkSettings(gameData, [setting]);
      if (checkSettingsResult === "") {
        loadLevelSettings(backData, gameData, gameInfo, gameVars, [setting], false);
        setTimeBombsTime(gameVars.timeBombsTime);
        updateGameCanvas();
      } else {
        showMessage("Error", checkSettingsResult);
      }
    }
  }

  async function clickLoadLevel() {
    let level = 200;

    const value = await showSelect(
      "Load level",
      "Load the first level of series:",
      ["1", "2", "3", "Small", "Easy", "Extreme", "Music"],
      0
    );

    if (value !== null) {
      switch (value) {
        case "1":
          level = 200;
          break;
        case "2":
          level = 300;
          break;
        case "3":
          level = 400;
          break;
        case "Small":
          level = 750;
          break;
        case "Easy":
          level = 3000;
          break;
        case "Extreme":
          level = 901;
          break;
        case "Music":
          level = 3200;
          break;
        default:
          level = 200;
          break;
      }
      await initLevel(level);
    }
  }

  async function clickSaveToMemory() {
    if (gameVars.restorePoint === 0) {
      showMessage("Info", reverseString(".level siht rof dewolla ton si yromem ot gnivaS"));
      return;
    }
    if (getSettings().lessQuestions) {
      saveToMemory(gameData, backData, gameInfo, gameVars, 0);
    } else {
      const confirm = await showConfirm("Question", "Save level to memory?");
      if (confirm === "YES") {
        saveToMemory(gameData, backData, gameInfo, gameVars, 0);
      }
    }
  }

  async function clickLoadFromMemory() {
    if (gameVars.restorePoint === 0) {
      showMessage("Info", reverseString(".level siht rof dewolla ton si yromem morf gnidaoL"));
      return;
    }
    handleLoadFromMemory(0);
  }

  async function handleLoadFromMemory(idx) {
    async function load() {
      if ((idx === 0) && globalVars.createLevel) {
        saveUndo("Load from memory", "level");
      }
      const data = loadFromMemory(idx);
      if (data === null) {
        if (idx > 0) {
          // Gate travelling for the first time
          await initLevel(gameVars.currentLevel, true);
        } else {
          showMessage("Info", "No level in memory.");
        }
      } else {
        clearPlayedNotes();
        gameData = null;
        gameData = data.gameData;
        backData = null;
        backData = data.backData;
        gameInfo = null;
        gameInfo = data.gameInfo;
        if (gameInfo.twoBlue && !gameInfo.twoBlueConnected && gameInfo.player === 2) {
          gameInfo.blueBall = gameInfo.blueBall2;
        } else {
          gameInfo.blueBall = gameInfo.blueBall1;
        }
        gameVars = null;
        gameVars = data.gameVars;
        setTimeBombsTime(gameVars.timeBombsTime);
        updateProgressText();
        updatePistons(gameData, gameInfo, gameVars);
        updateGameCanvas();
        updateGreen();
        resetTime();
      }
    }

    if (getSettings().lessQuestions || (idx > 0)) {
      await load();
    } else {
      const confirm = await showConfirm("Question", "Load level from memory?");
      if (confirm === "YES") {
        load();
      }
    }
  }

  async function clickExportLevel() {
    const ok = await exportLevel(backData, gameData, gameInfo, gameVars);
    if (!ok) {
      console.log("Error while exporting level");
    }
  }

  async function clickImportLevel() {
    const result = await importLevel();

    if (result !== null) {
      if (result.error) {
        showMessage("Error", result.error);
        return;
      }

      if (globalVars.createLevel) {
        saveUndo("Import level", "level");
      }
      createLevelSelectedCell = null;
      clearMemory(1);
      clearMemory(2);
      globalVars.isInOtherWorld = false;
      globalVars.otherWorldGreen = -1;
      globalVars.loading = true;
      globalVars.createLevelZoom = 0;
      clearPlayedNotes();
      initGameVars(gameVars);
      backData = null;
      backData = result.backData;
      gameData = null;
      gameData = result.gameData;
      getGameInfo(backData, gameData, gameInfo);
      loadLevelSettings(backData, gameData, gameInfo, gameVars, result.levelSettings);
      setTimeBombsTime(gameVars.timeBombsTime);
      gameVars.laser = null;
      gameVars.gameOver = false;
      gameVars.currentLevel = 9999;
      fixDoors(gameInfo);
      updateGameInfo(gameData, gameInfo);
      updatePistons(gameData, gameInfo, gameVars);
      updateGameCanvas();
      updateGreen();
      updateProgressText();
      if (gameVars.startlevelmessage !== "") {
        showMessage("Message", gameVars.startlevelmessage);
      }
      resetTime();
      globalVars.loading = false;
    }
  }

  async function clickExportProgress() {
    const ok = await exportProgress(progressLevel(), solvedLevels);
    if (!ok) {
      console.log("Error while exporting progress");
    }
  }

  async function clickImportProgress() {
    const result = await importProgress();

    if (!result) {
      return;
    }
    if (result.error) {
      showMessage("Error", result.error);
      return;
    }
    updateProgressText();
  }

  async function clickRedo() {
    if (redoPossible) {
      const confirm = await showConfirm("Question", "Redo?");
      if (confirm === "YES") {
        saveUndo("Redo", "level", null);
        redoPossible = false;
        handleLoadFromMemory(5);
        updateGameCanvas();
        updateGreen();
      }
    } else {
      showMessage("Message", "There is nothing to redo.");
    }
  }

  async function clickUndo() {
    if (undoBuffer.length > 0) {
      const confirm = await showConfirm("Question", `Undo ${undoBuffer[undoBuffer.length - 1].action}?`);
      if (confirm === "YES") {
        saveToMemory(gameData, backData, gameInfo, gameVars, 5);
        redoPossible = true;
        const undoItem = undoBuffer.pop();
        const obj = JSON.parse(undoItem.objString);
        switch (undoItem.type) {
          case "level":
            handleLoadFromMemory(4);
            break;
          case "single":
            loadCellForUndo(backData, gameData, gameInfo, obj);
            break;
          case "move":
            if (obj !== null) {
              moveSelectedObject({ x: obj.x1, y: obj.y1 }, "position", { x: obj.x2, y: obj.y2 }, false);
            }
            break;
          case "bgcolors":
            if (obj !== null) {
              gameVars.bgcolor.length = 0;
              gameVars.bgcolor = obj.colors;
            }
            break;
          case "fgcolors":
            if (obj !== null) {
              gameVars.fgcolor.length = 0;
              gameVars.fgcolor = obj.colors;
            }
            break;
          case "ignorepattern":
            if (obj !== null) {
              gameVars.ignorePattern.length = 0;
              gameVars.ignorePattern = obj.list;
            }
            break;
          default:
            break;
        }
        updateGameCanvas();
        updateGreen();
      }
    } else {
      showMessage("Message", "There is nothing to undo.")
    }
  }

  async function randomLevel() {
    const confirm = await showConfirm("Question", "Load a random level?");
    if (confirm === "YES") {
      await initLevel(getRandomLevel(gameVars.currentLevel));
    }
  }

  function showWhatBlueBallHas() {
    let msg = "";

    function addItem(item) {
      if (msg !== "") {
        msg += ", ";
      }
      msg += item;
    }

    if (gameInfo.hasBrownBall) {
      addItem("brown ball");
    }
    if (gameInfo.hasCoilSpring) {
      addItem("coil spring");
    }
    if (gameInfo.hasDivingGlasses) {
      addItem("diving glasses");
    }
    if (gameInfo.hasFishFood) {
      addItem("fish food");
    }
    if (gameInfo.hasFreezeGun) {
      addItem("freeze gun");
    }
    if (gameInfo.hasKey) {
      addItem("key");
    }
    if (gameInfo.hasBlueKey) {
      addItem("blue key");
    }
    if (gameInfo.hasGreenKey) {
      addItem("green key");
    }
    if (gameInfo.hasPinkKey) {
      addItem("pink key");
    }
    if (gameInfo.hasPurpleKey) {
      addItem("purple key");
    }
    if (gameInfo.hasRedKey) {
      addItem("red key");
    }
    if (gameInfo.hasWhiteKey) {
      addItem("white key");
    }
    if (gameInfo.hasYellowKey) {
      addItem("yellow key");
    }
    if (gameInfo.hasLadder) {
      addItem("ladder");
    }
    if (gameInfo.hasLightBlueBall) {
      addItem("light blue ball");
    }
    if (gameInfo.hasOrangeBall) {
      addItem("orange ball");
    }
    if (gameInfo.hasPickaxe) {
      addItem("pickaxe");
    }
    if (gameInfo.hasPinkBall) {
      addItem("pink ball");
    }
    if (gameInfo.hasPropeller) {
      addItem("propeller");
    }
    if (gameInfo.hasPurpleBall) {
      addItem("purple ball");
    }
    if (gameInfo.hasRedBall) {
      addItem("red ball");
    }
    if (gameInfo.hasSelfDestructingTeleportsCreator) {
      addItem("self-destructing teleports creator");
    }
    if (gameInfo.hasShrinker) {
      addItem("shrinker");
    }
    if (gameInfo.hasTelekineticPower) {
      addItem("telekinetic power");
    }
    if (gameInfo.hasTeleportsCreator) {
      addItem("teleports creator");
    }
    if (gameInfo.hasWeakStone) {
      addItem("weak stone");
    }
    if (gameInfo.hasWhiteBall) {
      addItem("white ball");
    }
    if (gameInfo.hasYellowBall) {
      addItem("yellow ball");
    }

    if (msg === "") {
      msg = "You have nothing!";
    } else {
      msg = "You have the following: " + msg;
    }
    showMessage("Info", msg);
  }

  function handleChangeSettings() {
    setSettings(
      cbArrowButtons.current.checked,
      cbQuestions.current.checked,
      tryParseInt(cbMusic.current.value, 50),
      tryParseInt(cbSound.current.value, 50),
      cbUseBrowserAudioValues.current.checked,
    );
    saveSettings();
    updateGameButtonsDisplay();
    updateGameCanvas();
  }

  async function handleCreateLevel() {
    let msg = "";

    createLevelSelectedCell = null;
    globalVars.createLevel = cbCreateLevel.current.checked;
    if (globalVars.createLevel) {
      if (memoryIsEmpty(3)) {
        await clickNewLevel(true);
      } else {
        await handleLoadFromMemory(3);
      }
      fillMenu(1);
    } else {
      msg = fixLevel(backData, gameData, gameInfo);
      updateGreen();
      if (msg !== "") {
        showMessage("Error", msg);
      }
      saveToMemory(gameData, backData, gameInfo, gameVars, 3);
    }
    clearPlayedNotes();
    fixDoors(gameInfo);
    updateGameInfo(gameData, gameInfo);
    updateGameButtonsDisplay();
    updateCreateLevelCanvasDisplay();
    updateMenuItemsDisplay();
    updatePistons(gameData, gameInfo, gameVars);
    updateGameCanvas();
    updateCreateLevelCanvas();
    resetTime();
  }

  function fillMenu(n) {
    let arr0 = null;
    let arr1 = null;
    let arr2 = null;

    createLevelMenu = n;
    gameDataMenu = null;
    gameDataMenu = [];
    backDataMenu = null;
    initGameInfo(gameInfoMenu);
    initGameVars(gameVarsMenu);

    for (let i = 0; i < 3; i++) {
      gameDataMenu.push([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
    }
    backDataMenu = zeroArray(gameDataMenu.length, gameDataMenu[0].length);

    switch (globalVars.createLevelMenuPage) {
      case 1:
        arr0 = [2083, 2084, 1, 4, 8, 9, 159, 209, 6, 171, 255, 2033, 2050, 2051, 2097, 2101];
        break;
      case 2:
        arr0 = [2083, 2084, 10, 20, 31, 157, 153, 91, 241, 263, 0, 0, 0, 0, 2097, 2101];
        break;
      default:
        break;
    }
    for (let i = 0; i < arr0.length; i++) {
      if (i < gameDataMenu[0].length) {
        addObject(backDataMenu, gameDataMenu, gameInfoMenu, i, 0, arr0[i]);
      }
    }
    switch (globalVars.createLevelMenuPage) {
      case 1:
        switch (n) {
          case 1:
            // Delete
            arr1 = [2050, 2051, 2140];
            arr2 = [0];
            break;
          case 2:
            // Select
            arr1 = [2040, 2041, 2042, 2043, 2095, 2096];
            arr2 = [0];
            break;
          case 3:
            // Stones
            switch (globalVars.createLevelStonesPage) {
              case 2:
                arr1 = [214, 210, 220, 224, 213, 221, 223, 215, 0, 0, 198, 2092, 2219, 36, 37, 117];
                arr2 = [222, 218, 212, 216, 217, 225, 219, 211, 0, 0, 0, 2220, 2139, 2140, 2141, 2101];
                break;
              default:
                // page 1
                arr1 = [1, 258, 15, 16, 17, 18, 141, 142, 143, 144, 259, 260, 261, 262, 145, 146];
                arr2 = [147, 148, 149, 150, 151, 152, 174, 175, 176, 177, 35, 12, 34, 99, 22, 2101];
                break;
            }
            break;
          case 4:
            // Balls
            switch (globalVars.createLevelBallsPage) {
              case 2:
                arr1 = [199, 207, 244, 2133, 2148, 256];
                arr2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2101];
                break;
              default:
                // page 1
                arr1 = [2, 3, 140, 168, 192, 195, 197, 202, 204, 254, 4, 200, 5, 126, 127, 128];
                arr2 = [129, 130, 28, 100, 101, 102, 103, 104, 83, 82, 98, 40, 203, 253, 0, 2101];
                break;
            }
            break;
          case 5:
            // Red balls
            arr1 = [8, 201, 2045, 2046, 2047, 105, 95, 96, 120];
            arr2 = [0];
            break;
          case 6:
            // Yellow balls
            arr1 = [9, 196, 84, 85, 86, 138, 139, 155, 115, 116, 131, 136, 156, 121, 122, 123];
            arr2 = [124, 125, 208];
            break;
          case 7:
            // Pistons
            arr1 = [158, 159, 161, 163, 165, 2092, 2038, 2039, 0, 0, 0, 0, 0, 0, 0];
            arr2 = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
            break;
          case 8:
            // Pushers
            arr1 = [209, 2092, 2133, 2208, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            arr2 = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
            break;
          case 9:
            // Elevators
            arr1 = [6, 7, 246, 247, 39, 25, 90, 108, 80, 137, 118, 109, 110, 111, 112, 2208];
            arr2 = [81, 178, 2133, 2144, 2092, 2039];
            break;
          case 10:
            // Conveyor belts
            arr1 = [171, 172, 173, 2092, 2133];
            arr2 = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
            break;
          case 11:
            // detectors  
            switch (globalVars.createLevelDetectorPage) {
              case 2:
                arr1 = [2221, 2223, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2101];
                arr2 = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032];
                break;
              default:
                // page 1
                arr1 = [255, 2092, 2144, 2215, 2202, 2204, 2203, 2206, 2211, 2207, 2208, 2209, 2205, 2210, 2222, 2101];
                arr2 = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
                break;
            }
            break;
          case 12:
            // Groups
            arr1 = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
            arr2 = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032];
            break;
          case 13:
          case 14:
            // Foreground colors and Background colors
            arr1 = [2052, 2053, 2054, 2055, 2056, 2057, 2058, 2059, 2060, 2061, 2062, 2063, 2064, 2065, 2066, 2067];
            arr2 = [2068, 2069, 2070, 2071, 2072, 2073, 2074, 2075, 2076, 2077, 2078, 2079, 2080, 2081, 2083, 2101];
            break;
          case 15:
            // Info
            arr1 = [2097, 2098, 2099, 2134, 2135, 2136, 2137, 2138];
            arr2 = [0];
            break;
          default:
            arr1 = [0];
            arr2 = [0];
            break;
        }
        break;
      case 2:
        switch (n) {
          case 1:
            // Delete
            arr1 = [2050, 2051, 2140];
            arr2 = [0];
            break;
          case 2:
            // Select
            arr1 = [2040, 2041, 2042, 2043, 2095, 2096];
            arr2 = [0];
            break;
          case 3:
            // Doors
            arr1 = [10, 11, 87, 88, 13, 169, 30, 29, 2214];
            arr2 = [0];
            break;
          case 4:
            // Water
            switch (globalVars.createLevelWaterPage) {
              case 2:
                arr1 = [249, 252, 205, 206, 248, 2200, 250, 251];
                arr2 = [2169, 2170, 2171, 2172, 2173, 2174, 2175, 2176, 2177, 2178, 0, 0, 0, 0, 0, 2101];
                break;
              default:
                // page 1
                arr1 = [23, 20, 113, 114, 26, 27, 243, 2149, 2151, 2152, 2153, 2150, 2213, 0, 0, 0];
                arr2 = [2154, 2155, 2156, 2157, 2158, 2159, 2160, 2161, 2162, 2163, 2164, 2165, 2166, 2167, 2168, 2101];
                break;
            }
            break;
          case 5:
            // Teleports
            arr1 = [31, 92, 170, 193, 194];
            arr2 = [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016];
            break;
          case 6:
            // Music box
            arr1 = [157, 2092, 2212, 2132, 2218, 2216, 2131, 2133, 2034, 2035, 2103, 2146, 2147, 2217, 2202, 2222];
            arr2 = [2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2118, 2119];
            break;
          case 7:
            // Patterns
            arr1 = [153, 154, 234, 235, 236, 237, 238, 239, 240];
            arr2 = [0];
            break;
          case 8:
            // Misc
            arr1 = [91, 119, 120, 97, 208, 157, 167, 89, 183, 184, 185, 21, 0, 0, 0, 2145];
            arr2 = [257, 2092, 2133, 2215, 2202, 2208];
            break;
          case 9:
            // Answer balls
            arr1 = [241, 2142, 2201, 242, 245, 2143, 2092, 0, 0, 0, 0, 0, 0, 0, 0, 2222];
            arr2 = [0];
            break;
          case 10:
            // User objects
            switch (globalVars.createLevelUserObjectPageA) {
              case 3:
                arr1 = [2314, 2315, 2316, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2222, 2100, 2101];
                break;
              case 2:
                arr1 = [2208, 2313, 2144, 2303, 2145, 2304, 2307, 2306, 2300, 2301, 2133, 2302, 2312, 2222, 2100, 2101];
                break;
              default:
                // page 1
                arr1 = [263, 2092, 2215, 2151, 2149, 2225, 2226, 2305, 2224, 2308, 2309, 2310, 2311, 2222, 2100, 2101];
                break;
            }
            switch (globalVars.createLevelUserObjectPageB) {
              case 2:
                arr2 = [2241, 2242, 2243, 2244, 2245, 2252, 2253, 2254, 2246, 2247, 2248, 2249, 2250, 2251, 2100, 2101];
                break;
              case 3:
                arr2 = [2255, 2297, 2298, 2299, 2256, 2257, 2258, 2259, 2260, 2261, 2262, 2270, 2271, 2272, 2100, 2101];
                break;
              case 4:
                arr2 = [2273, 2274, 2275, 2276, 2277, 2278, 2279, 2280, 2281, 2282, 2283, 2284, 2285, 0, 2100, 2101];
                break;
              default:
                // page 1
                arr2 = [2227, 2228, 2229, 2230, 2231, 2232, 2233, 2234, 2235, 2236, 2237, 2238, 2239, 2240, 2100, 2101];
                break;
            }
            break;
          case 15:
            // Info
            arr1 = [2097, 2098, 2099, 2134, 2135, 2136, 2137, 2138];
            arr2 = [0];
            break;
          default:
            arr1 = [0];
            arr2 = [0];
            break;
        }
        break;
      default:
        break;
    }

    if ((arr0.length > 16) || (arr1.length > 16) || (arr2.length > 16)) {
      showMessage("Error", "Invalid Create level menu data!");
    }
    for (let i = 0; i < arr1.length; i++) {
      if (i < gameDataMenu[1].length) {
        addObject(backDataMenu, gameDataMenu, gameInfoMenu, i, 1, arr1[i]);
      }
    }
    for (let i = 0; i < arr2.length; i++) {
      if (i < gameDataMenu[2].length) {
        addObject(backDataMenu, gameDataMenu, gameInfoMenu, i, 2, arr2[i]);
      }
    }
  }

  async function initLevel(n, gateTravelling = false) {
    let data = [];
    let gd;

    try {
      if (!gateTravelling) {
        globalVars.isInOtherWorld = false;
        globalVars.otherWorldGreen = -1;
        clearPlayedNotes();
        clearMemory(1);
        clearMemory(2);
        resetTime();
      }
      globalVars.loading = true;
      initGameVars(gameVars);
      gameVars.currentLevel = n;
      gameInfo.blueBall.x = -1;
      gameInfo.blueBall.y = -1;
      data = await getLevel(gameVars.currentLevel, gateTravelling);
      if (data.error !== "") {
        showMessage("Error", data.error);
      }
      gd = stringArrayToNumberArray(data.levelData);
      backData = null;
      backData = gd.backData;
      gameData = null;
      gameData = gd.gameData;
      getGameInfo(backData, gameData, gameInfo);
      loadLevelSettings(backData, gameData, gameInfo, gameVars, data.levelSettings);
      if ((gameVars.extra > 0) && !globalVars.uf && !globalVars.up) {
        await initLevel(200, false);
      }
      gameVars.laser = null;
      gameVars.gameOver = false;
      setTimeBombsTime(gameVars.timeBombsTime);
      fixDoors(gameInfo);
      updateGameInfo(gameData, gameInfo);
      updateProgressText();
      updatePistons(gameData, gameInfo, gameVars);
      await loadMusicFonts();
      updateGameCanvas();
      updateGreen();
      if (gameVars.startlevelmessage !== "") {
        showMessage("Message", gameVars.startlevelmessage);
      }
      globalVars.loading = false;
    } catch (err) {
      console.log(err);
    }
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function pressKeysSequentially(keys) {
    if (gameInfo.twoBlue && gameInfo.twoBlueConnected) {
      return;
    }

    for (let i = 0; i < keys.length; i++) {
      const e = { key: keys[i], altKey: false, ctrlKey: false, shiftKey: false };
      handleKeyDown2(e);
      await sleep(150);
    }
  }

  function handleClickedLevel() {
    let result = -1;

    if ((globalVars.clickedLevel > 0) && (globalVars.uf || firstOfSeries(globalVars.clickedLevel) ||
      (globalVars.up && solvedLevels.includes(globalVars.clickedLevel - 2)) ||
      solvedLevels.includes(globalVars.clickedLevel) || solvedLevels.includes(globalVars.clickedLevel - 1))) {
      result = globalVars.clickedLevel;
      globalVars.clickedLevel = -1;
    }
    return result;
  }

  async function handleKeyDown1(e) {
    let playerKey = false;

    switch (e.key) {
      case "ArrowLeft":
      case "ArrowRight":
        playerKey = true;
        break;
      case "q":
      case "w":
      case "e":
      case "a":
      case "s":
      case "d":
      case "y":
      case "z":
      case "c":
      case "ArrowUp":
      case "ArrowDown":
        playerKey = !e.shiftKey;
        break;
      default:
        break;
    }
    if (e.altKey || e.ctrlKey) {
      playerKey = false;
    }

    if (!globalVars.createLevel && !globalVars.reading && !kPressed && !dropPressed && gameInfo.twoBlue && gameInfo.twoBlueConnected && playerKey) {
      for (let i = 0; i < 2; i++) {
        if (i === 0) {
          gameInfo.blueBall = gameInfo.blueBall1;
        } else {
          gameInfo.blueBall = gameInfo.blueBall2;
        }
        handleKeyDown2(e);
      }
    } else {
      handleKeyDown2(e);
    }
  }

  async function handleKeyDown2(e) {
    let info = {
      action: "",
      aug: false,
      dim: false,
      dom7: false,
      eating: false,
      freezeTime: 0,
      maj7: false,
      major: false,
      message: "",
      minor: false,
      player: false,
      slowDownYellow: false,
      sound: "",
      sus2: false,
      sus4: false,
      update: false,
    };

    let action = "";
    let actionIndex = -1;
    let actions = null;
    let previousBlueBallX = -1;
    let previousBlueBallY = -1;
    let previousBlueKey = false;
    let previousCoilSpring = false;
    let previousDivingGlasses = false;
    let previousGreenKey = false;
    let previousKey = false;
    let previousPickaxe = false;
    let previousPinkKey = false;
    let previousPurpleKey = false;
    let previousRedKey = false;
    let previousWhiteKey = false;
    let previousYellowKey = false;
    let codes = "";
    let detectorResult = null;
    let eventAteSmallGreenBall = false;
    let eventMovedDownByPlayer = false;
    let eventMovedLeftByPlayer = false;
    let eventMovedRightByPlayer = false;
    let eventMovedUpByPlayer = false;
    let eventOpeningDoor = false;
    let eventTookCoilSpring = false;
    let eventTookDivingGlasses = false;
    let eventTookKey = false;
    let eventTookPickaxe = false;
    let eventUserKey1Pressed = false;
    let eventUserKey2Pressed = false;
    let direction = "";
    const gravityDown = (gameVars.gravity === "down");
    let isJumping = false;
    let index = -1;
    let playSounds = [];
    const swap = gameVars.swapLeftRight;
    let variables = "";

    function addSound(sound) {
      if (!playSounds.includes(sound)) {
        playSounds.push(sound);
      }
    }

    function checkChanges() {
      if (gameInfo.blueBall.x > previousBlueBallX) {
        eventMovedRightByPlayer = true;
      }
      if (gameInfo.blueBall.x < previousBlueBallX) {
        eventMovedLeftByPlayer = true;
      }
      if (gameInfo.blueBall.y > previousBlueBallY) {
        eventMovedDownByPlayer = true;
      }
      if (gameInfo.blueBall.y < previousBlueBallY) {
        eventMovedUpByPlayer = true;
      }
      if (gameInfo.hasCoilSpring && !previousCoilSpring) {
        eventTookCoilSpring = true;
      }
      if (gameInfo.hasDivingGlasses && !previousDivingGlasses) {
        eventTookDivingGlasses = true;
      }
      if ((gameInfo.hasBlueKey && !previousBlueKey) || (gameInfo.hasGreenKey && !previousGreenKey) || (gameInfo.hasKey && !previousKey) ||
        (gameInfo.hasPinkKey && !previousPinkKey) || (gameInfo.hasPurpleKey && !previousPurpleKey) || (gameInfo.hasRedKey && !previousRedKey) ||
        (gameInfo.hasWhiteKey && !previousWhiteKey) || (gameInfo.hasYellowKey && !previousYellowKey)) {
        eventTookKey = true;
      }
      if (gameInfo.hasPickaxe && !previousPickaxe) {
        eventTookPickaxe = true;
      }
    }

    function processDetectorResult(result) {
      if (result.explosion) {
        addSound("explosion");
        gameVars.explosionCounter = 2;
      }
      if (result.updated) {
        info.update = true;
        updateGreen();
      }
    }

    function savePrevious() {
      previousBlueBallX = gameInfo.blueBall.x;
      previousBlueBallY = gameInfo.blueBall.y;
      previousBlueKey = gameInfo.hasBlueKey;
      previousCoilSpring = gameInfo.hasCoilSpring;
      previousDivingGlasses = gameInfo.hasDivingGlasses;
      previousGreenKey = gameInfo.hasGreenKey;
      previousKey = gameInfo.hasKey;
      previousPickaxe = gameInfo.hasPickaxe;
      previousPinkKey = gameInfo.hasPinkKey;
      previousPurpleKey = gameInfo.hasPurpleKey;
      previousRedKey = gameInfo.hasRedKey;
      previousWhiteKey = gameInfo.hasWhiteKey;
      previousYellowKey = gameInfo.hasYellowKey;
    }

    if (modalOpen) {
      return;
    }

    // Ignore 
    if (["Alt", "Ctrl", "Shift"].includes(e.key)) {
      return;
    }

    if (globalVars.reading) {
      if (e.key === "$") {
        globalVars.reading = false;
        globalVars.uf = (globalVars.input === getFredCode());
      } else {
        globalVars.input += e.key;
      }
      return;
    }

    if (globalVars.loading || gameVars.gameOver || gameVars.teleporting > 0 || gameVars.gateTravelling > 0) {
      return;
    }
    if (gameInfo.blueBall.x === -1 || gameInfo.blueBall.y === -1 || gameData.length === 0) {
      return;
    }


    if (e.preventDefault) {
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === " "
      ) {
        e.preventDefault();
      }
    }

    if (globalVars.createLevel) {
      if (!e.altKey && !e.ctrlKey && !e.shiftKey) {
        let direction = "";
        switch (e.key) {
          case "ArrowLeft":
            direction = "left";
            break;
          case "ArrowRight":
            direction = "right";
            break;
          case "ArrowUp":
            direction = "up";
            break;
          case "ArrowDown":
            direction = "down";
            break;
          default:
            break;
        }
        if (direction !== "") {
          moveSelectedObject(createLevelSelectedCell, direction, null, true);
        }
      }

      if (!e.altKey && !e.ctrlKey && e.shiftKey) {
        switch (e.key) {
          case "C":
            clickInsertColumn();
            break;
          case "R":
            clickInsertRow();
            break;
          default:
            break;
        }
      }

      if (!e.altKey && e.ctrlKey && !e.shiftKey) {
        switch (e.key) {
          case "y":
            clickRedo();
            break;
          case "z":
            clickUndo();
            break;
          default:
            break;
        }
      }

      return;
    }

    if (e.altKey || e.ctrlKey) {
      return;
    }

    if (gameInfo.action !== "") {
      direction = "";
      if (e.shiftKey) {
        switch (e.key) {
          case "ArrowLeft":
            direction = "upleft";
            break;
          case "ArrowRight":
            direction = "upright";
            break;
          default:
            break;
        }
      } else {
        switch (e.key) {
          case "ArrowLeft":
          case "a":
          case "A":
            direction = "left";
            break;
          case "ArrowRight":
          case "d":
          case "D":
            direction = "right";
            break;
          case "ArrowUp":
          case "w":
          case "W":
            direction = "up";
            break;
          case "q":
          case "Q":
            direction = "upleft";
            break;
          case "e":
          case "E":
            direction = "upright";
            break;
          case "ArrowDown":
          case "s":
          case "S":
            direction = "down";
            break;
          case "y":
          case "Y":
          case "z":
          case "Z":
            direction = "downleft";
            break;
          case "c":
          case "C":
            direction = "downright";
            break;
          default:
            break;
        }
      }
      if (direction !== "") {
        if (swap) {
          switch (direction) {
            case "left":
              direction = "right";
              break;
            case "right":
              direction = "left";
              break;
            case "upleft":
              direction = "upright";
              break;
            case "upright":
              direction = "upleft";
              break;
            case "downleft":
              direction = "downright";
              break;
            case "downright":
              direction = "downleft";
              break;
            default:
              break;
          }
        }
        switch (gameInfo.action) {
          case "createTeleports":
            createTeleports(backData, gameData, gameInfo, false, direction);
            updateGameCanvas();
            break;
          case "createSelfDestructingTeleports":
            createTeleports(backData, gameData, gameInfo, true, direction);
            updateGameCanvas();
            break;
          case "shrink":
            shrinkObject(gameData, gameInfo, direction);
            updateGameCanvas();
            break;
          case "freeze":
            freezeWater(backData, gameData, gameInfo, direction);
            updateGameCanvas();
            break;
          case "feedFish":
            feedFish(backData, gameData, gameInfo, direction);
            updateGameCanvas();
            break;
          default:
            break;
        }
      }
      gameInfo.action = "";
      updateGameButtonsDisplay();
      return;
    }

    actionIndex = -1;

    if ("1234567890".includes(e.key)) {
      index = parseInt(e.key);
      if (index === 0) {
        index = 10;
      }
      index--;
      index = actionKeys[index];
      if (hasAction(gameInfo, index)) {
        actionIndex = index;
      }
    }

    if (dropPressed) {
      switch (e.key) {
        case "w":
        case "W":
          actionIndex = 2;
          break;
        case "l":
        case "L":
          actionIndex = 3;
          break;
        case "y":
        case "Y":
          actionIndex = 4;
          break;
        case "r":
        case "R":
          actionIndex = 5;
          break;
        case "p":
        case "P":
          if (e.shiftKey) {
            actionIndex = 8; // pink
          } else {
            actionIndex = 6; // purple
          }
          break;
        case "o":
        case "O":
          actionIndex = 7;
          break;
        default:
          break;
      }
    }

    if (e.key === " ") {
      actions = [];
      for (let i = 0; i < actionList.length; i++) {
        if (hasAction(gameInfo, i)) {
          actions.push(actionList[i]);
        }
      }
      action = "";
      if (actions.length === 1) {
        action = actions[0];
      } else if (actions.length > 1) {
        action = await showSelect("Action", "Select action", actions, 0);
        if (action === null) {
          action = "";
        }
      }
      switch (action) {
        case "Create teleports":
          actionIndex = 0;
          break;
        case "Create self-destructing teleports":
          actionIndex = 1;
          break;
        case "Drop white ball":
          actionIndex = 2;
          break;
        case "Drop light blue ball":
          actionIndex = 3;
          break;
        case "Drop yellow ball":
          actionIndex = 4;
          break;
        case "Drop red ball":
          actionIndex = 5;
          break;
        case "Drop purple ball":
          actionIndex = 6;
          break;
        case "Drop orange ball":
          actionIndex = 7;
          break;
        case "Drop pink ball":
          actionIndex = 8;
          break;
        case "Drop brown ball":
          actionIndex = 9;
          break;
        case "Shrink object":
          actionIndex = 10;
          break;
        case "Freeze water":
          actionIndex = 11;
          break;
        case "Use telekinetic power":
          actionIndex = 12;
          break;
        case "Feed fish":
          actionIndex = 13;
          break;
        default:
          break;
      }
      updateGameButtonsDisplay();
    }

    switch (actionIndex) {
      case 0:
        gameInfo.action = "createTeleports";
        break;
      case 1:
        gameInfo.action = "createSelfDestructingTeleports";
        break;
      case 2:
        info = dropObject(gameData, gameInfo, "whiteBall");
        break;
      case 3:
        info = dropObject(gameData, gameInfo, "lightBlueBall");
        break;
      case 4:
        info = dropObject(gameData, gameInfo, "yellowBall");
        break;
      case 5:
        info = dropObject(gameData, gameInfo, "redBall");
        break;
      case 6:
        info = dropObject(gameData, gameInfo, "purpleBall");
        break;
      case 7:
        info = dropObject(gameData, gameInfo, "orangeBall");
        break;
      case 8:
        info = dropObject(gameData, gameInfo, "pinkBall");
        break;
      case 9:
        info = dropObject(gameData, gameInfo, "brownBall");
        break;
      case 10:
        gameInfo.action = "shrink";
        break;
      case 11:
        gameInfo.action = "freeze";
        break;
      case 12:
        info = moveObjectWithTelekineticPower(gameData, gameInfo, gameVars);
        break;
      case 13:
        gameInfo.action = "feedFish";
        break;
      default:
        break;
    }

    switch (e.key) {
      case "b":
      case "B": {
        if (gameInfo.twoBlue && !gameInfo.twoBlueConnected) {
          switchPlayer(gameInfo);
          info.update = true;
        }
        break;
      }
      case "r":
      case "R":
        if (!kPressed && !dropPressed) {
          tryAgain();
        }
        break;
      default:
        break;
    }
    if (e.shiftKey) {
      switch (e.key) {
        case "ArrowLeft":
          savePrevious();
          info = jumpLeftOrRight(backData, gameData, gameInfo, gameVars, swap ? "right" : "left");
          checkChanges();
          break;
        case "ArrowRight":
          savePrevious();
          info = jumpLeftOrRight(backData, gameData, gameInfo, gameVars, swap ? "left" : "right");
          checkChanges();
          break;
        default:
          break;
      }
    } else {
      switch (e.key) {
        case "ArrowLeft":
        case "a":
        case "A":
          savePrevious();
          if (swap) {
            info = moveRight(backData, gameData, gameInfo, gameVars);
          } else {
            info = moveLeft(backData, gameData, gameInfo, gameVars);
          }
          checkChanges();
          break;
        case "ArrowRight":
        case "d":
        case "D":
          savePrevious();
          if (swap) {
            info = moveLeft(backData, gameData, gameInfo, gameVars);
          } else {
            info = moveRight(backData, gameData, gameInfo, gameVars);
          }
          checkChanges();
          break;
        case "ArrowUp":
        case "w":
        case "W":
          if (!dropPressed || (e.key === "ArrowUp")) {
            savePrevious();
            if (gravityDown || ignoreGravity) {
              info = jump(backData, gameData, gameInfo, gameVars);
              if (info.player && !gameInfo.hasPropeller && !inWater(gameInfo.blueBall.x, gameInfo.blueBall.y, backData)) {
                isJumping = true;
              }
            } else {
              info = pushObject(backData, gameData, gameInfo, gameVars);
            }
            checkChanges();
          }
          break;
        case "q":
        case "Q":
          savePrevious();
          if (gravityDown || ignoreGravity) {
            info = jumpLeftOrRight(backData, gameData, gameInfo, gameVars, swap ? "right" : "left");
            if (info.player && !gameInfo.hasPropeller && !inWater(gameInfo.blueBall.x, gameInfo.blueBall.y, backData)) {
              isJumping = true;
            }
          } else {
            info = moveDiagonal(backData, gameData, gameInfo, gameVars, swap ? "right" : "left");
          }
          checkChanges();
          break;
        case "e":
        case "E":
          savePrevious();
          if (gravityDown || ignoreGravity) {
            info = jumpLeftOrRight(backData, gameData, gameInfo, gameVars, swap ? "left" : "right");
            if (info.player && !gameInfo.hasPropeller && !inWater(gameInfo.blueBall.x, gameInfo.blueBall.y, backData)) {
              isJumping = true;
            }
          } else {
            info = moveDiagonal(backData, gameData, gameInfo, gameVars, swap ? "left" : "right");
          }
          checkChanges();
          break;
        case "ArrowDown":
        case "s":
        case "S":
          savePrevious();
          if (gravityDown || ignoreGravity) {
            info = pushObject(backData, gameData, gameInfo, gameVars);
          } else {
            info = jump(backData, gameData, gameInfo, gameVars);
            if (info.player && !gameInfo.hasPropeller && !inWater(gameInfo.blueBall.x, gameInfo.blueBall.y, backData)) {
              isJumping = true;
            }
          }
          checkChanges();
          break;
        case "y":
        case "Y":
        case "z":
        case "Z":
          if (!dropPressed) {
            savePrevious();
            if (gravityDown || ignoreGravity) {
              info = moveDiagonal(backData, gameData, gameInfo, gameVars, swap ? "right" : "left");
            } else {
              info = jumpLeftOrRight(backData, gameData, gameInfo, gameVars, swap ? "right" : "left");
              if (info.player && !gameInfo.hasPropeller && !inWater(gameInfo.blueBall.x, gameInfo.blueBall.y, backData)) {
                isJumping = true;
              }
            }
            checkChanges();
          }
          break;
        case "c":
        case "C":
          if (!kPressed) {
            savePrevious();
            if (gravityDown || ignoreGravity) {
              info = moveDiagonal(backData, gameData, gameInfo, gameVars, swap ? "left" : "right");
            } else {
              info = jumpLeftOrRight(backData, gameData, gameInfo, gameVars, swap ? "left" : "right");
              if (info.player && !gameInfo.hasPropeller && !inWater(gameInfo.blueBall.x, gameInfo.blueBall.y, backData)) {
                isJumping = true;
              }
            }
            checkChanges();
          }
          break;
        default:
          break;
      }
    }

    if (isJumping) {
      // To prevent that you fall from the elevator
      if (gameVars.elevatorCounter >= (gameVars.elevatorCountTo - 3)) {
        gameVars.elevatorCounter -= 2;
      }
    }

    // Create non-existing properties
    if (!Object.prototype.hasOwnProperty.call(info, "action")) {
      info.action = "";
    }
    if (!Object.prototype.hasOwnProperty.call(info, "aug")) {
      info.aug = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "dim")) {
      info.dim = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "dom7")) {
      info.dom7 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "eating")) {
      info.eating = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "freezeTime")) {
      info.freezeTime = 0;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "intervalMajor2")) {
      info.intervalMajor2 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "intervalMinor3")) {
      info.intervalMinor3 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "intervalMajor3")) {
      info.intervalMajor3 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "intervalP4")) {
      info.intervalP4 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "intervalP5")) {
      info.intervalP5 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "intervalP8")) {
      info.intervalP8 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "maj7")) {
      info.maj7 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "major")) {
      info.major = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "message")) {
      info.message = "";
    }
    if (!Object.prototype.hasOwnProperty.call(info, "minor")) {
      info.minor = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "player")) {
      info.player = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "slowDownYellow")) {
      info.slowDownYellow = 0;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "sound")) {
      info.sound = "";
    }
    if (!Object.prototype.hasOwnProperty.call(info, "sus2")) {
      info.sus2 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "sus4")) {
      info.sus4 = false;
    }
    if (!Object.prototype.hasOwnProperty.call(info, "update")) {
      info.update = false;
    }

    if (info.eating) {
      gameInfo.greenBalls--;
      eventAteSmallGreenBall = true;
    }
    if (info.sound === "unlock") {
      eventOpeningDoor = true;
      if (!gameVars.soundOpeningDoor) {
        info.sound = "";
      }
    }
    if (!globalVars.reading && !kPressed && !dropPressed) {
      if (e.key === gameInfo.userKey1) {
        eventUserKey1Pressed = true;
      }
      if (e.key === gameInfo.userKey2) {
        eventUserKey2Pressed = true;
      }
    }

    // Handle events
    if (gameInfo.detectors.length > 0) {
      if (eventAteSmallGreenBall) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_atesmallgreenball");
        processDetectorResult(detectorResult);
      }
      if (eventMovedDownByPlayer) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_moveddownbyplayer");
        processDetectorResult(detectorResult);
      }
      if (eventMovedLeftByPlayer) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_movedleftbyplayer");
        processDetectorResult(detectorResult);
      }
      if (eventMovedRightByPlayer) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_movedrightbyplayer");
        processDetectorResult(detectorResult);
      }
      if (eventMovedUpByPlayer) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_movedupbyplayer");
        processDetectorResult(detectorResult);
      }
      if (eventOpeningDoor) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_openingdoor");
        processDetectorResult(detectorResult);
      }
      if (eventTookCoilSpring) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_tookcoilspring");
        processDetectorResult(detectorResult);
      }
      if (eventTookDivingGlasses) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_tookdivingglasses");
        processDetectorResult(detectorResult);
      }
      if (eventTookKey) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_tookkey");
        processDetectorResult(detectorResult);
      }
      if (eventTookPickaxe) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_tookpickaxe");
        processDetectorResult(detectorResult);
      }
      if (eventUserKey1Pressed) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_userkey1pressed");
        processDetectorResult(detectorResult);
      }
      if (eventUserKey2Pressed) {
        detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_userkey2pressed");
        processDetectorResult(detectorResult);
      }
    }
    if (detectorResult !== null) {
      detectorResult = checkPistonsTriggers(backData, gameData, gameInfo, gameVars, "event_reset");
    }


    switch (info.action) {
      case "gateTravelling":
        gameVars.gateTravelling = 1;
        break;
      case "gravityDown":
        gameVars.gravity = "down";
        changeGravity(gameInfo, gameVars);
        updateGameButtonsDisplay();
        info.update = true;
        break;
      case "gravityUp":
        gameVars.gravity = "up";
        changeGravity(gameInfo, gameVars);
        updateGameButtonsDisplay();
        info.update = true;
        break;
      case "rotateLeft":
        if (rotateArea(backData, gameData, gameInfo, true)) {
          info.update = true;
        }
        break;
      case "rotateRight":
        if (rotateArea(backData, gameData, gameInfo)) {
          info.update = true;
        }
        break;
      case "teleporting":
        gameVars.teleporting = 1;
        break;
      default:
        break;
    }

    if (info.intervalMajor2 || info.intervalMinor3 || info.intervalMajor3 || info.intervalP4 || info.intervalP5 ||
      info.intervalP8 || info.major || info.minor || info.aug || info.dim || info.sus2 || info.sus4 || info.dom7 || info.maj7) {
      if (gameVars.lastMusicBox !== null) {
        if (onlyOneIsTrue([info.intervalMajor2, info.intervalMinor3, info.intervalMajor3, info.intervalP4, info.intervalP5,
        info.intervalP8, info.major, info.minor, info.aug, info.dim, info.sus2, info.sus4, info.dom7, info.maj7]) && (
            (info.major && (gameVars.lastMusicBox.chordTypeOrInterval === "major")) ||
            (info.minor && (gameVars.lastMusicBox.chordTypeOrInterval === "minor")) ||
            (info.aug && (gameVars.lastMusicBox.chordTypeOrInterval === "augmented")) ||
            (info.dim && (gameVars.lastMusicBox.chordTypeOrInterval === "diminished")) ||
            (info.sus2 && (gameVars.lastMusicBox.chordTypeOrInterval === "suspended second")) ||
            (info.sus4 && (gameVars.lastMusicBox.chordTypeOrInterval === "suspended fourth")) ||
            (info.dom7 && (gameVars.lastMusicBox.chordTypeOrInterval === "dominant seventh")) ||
            (info.maj7 && (gameVars.lastMusicBox.chordTypeOrInterval === "major seventh")) ||
            (info.intervalMajor2 && (gameVars.lastMusicBox.chordTypeOrInterval === "interval M2")) ||
            (info.intervalMinor3 && (gameVars.lastMusicBox.chordTypeOrInterval === "interval m3")) ||
            (info.intervalMajor3 && (gameVars.lastMusicBox.chordTypeOrInterval === "interval M3")) ||
            (info.intervalP4 && (gameVars.lastMusicBox.chordTypeOrInterval === "interval P4")) ||
            (info.intervalP5 && (gameVars.lastMusicBox.chordTypeOrInterval === "interval P5")) ||
            (info.intervalP8 && (gameVars.lastMusicBox.chordTypeOrInterval === "interval P8"))
          )) {
          gameData[gameVars.lastMusicBox.y][gameVars.lastMusicBox.x] = 0;
          gameVars.lastMusicBox = null;
        } else {
          gameVars.gameOver = true;
        }
      } else {
        gameVars.gameOver = true;
      }
    }

    // Game over must be checked before checking if the level is solved
    const gameOverResult = checkGameOver(backData, gameData, gameInfo, gameVars);
    if (gameOverResult.updateCanvas) {
      info.update = true;
    }
    for (let i = 0; i < gameOverResult.playSounds.length; i++) {
      const snd = gameOverResult.playSounds[i];
      addSound(snd);
    }
    if (info.freezeTime > 0) {
      gameVars.timeFreezer = info.freezeTime;
    }
    if (info.slowDownYellow > 0) {
      gameVars.yellowSlowCounter = info.slowDownYellow;
    }
    if (info.player) {
      gameVars.skipFalling = 1;
      updateGameCanvas();
    }
    if (info.update) {
      updateGameCanvas();
    }


    // Check if level is solved
    if (info.eating) {
      updateGreen();
      if (gameVars.soundEating) {
        addSound(reverseString("tae"));
      }
      if (!gameVars.gameOver && ((!gameInfo.hasTravelGate && (gameInfo.greenBalls === 0)) ||
        ((globalVars.thisWorldGreen === 0) && (globalVars.otherWorldGreen === 0)))
      ) {
        if (gameVars.currentLevel === 9999) {
          showMessage(reverseString("!snoitalutargnoC"), reverseString("!level eht devlos evah uoY"));
          await initLevel(gameVars.currentLevel);
        } else {
          let msg = reverseString(" edoc eht nwod etirW") + numberToCode(gameVars.currentLevel + 1);
          msg += reverseString(" level ot og ot ") + displayLevelNumber(gameVars.currentLevel + 1);
          msg += reverseString(" .tnaw uoy revenehw ");
          showMessage(reverseString("!snoitalutargnoC"), msg);
          await initLevel(gameVars.currentLevel + 1);
          await saveProgress(gameVars.currentLevel);
          updateProgressText();
        }
      }
    }

    if (info.sound !== "") {
      addSound(info.sound);
    }

    for (let i = 0; i < playSounds.length; i++) {
      const sound = playSounds[i];
      playSound(sound);
    }

    if (info.message !== "") {
      showMessage("Message", info.message);
    }

    // Detect pressing triggers also when walking fast
    runGameScheduler(false);

    if (kPressed) {
      if (e.key === "$") {
        globalVars.input = "";
        globalVars.reading = true;
      }

      if (globalVars.uf && (e.key === "!")) {
        e.preventDefault();
        const add = await showInput("Add solved levels", "Levels", "");
        if (add !== null) {
          addSolvedLevels(add);
          updateProgressText();
          saveProgress(gameVars.currentLevel);
        }
      }

      if (globalVars.uf && (e.key === "%")) {
        codes = "";
        const allLevels = getAllLevels();
        for (let i = 0; i < allLevels.length; i++) {
          const level = allLevels[i];
          if (i > 0) {
            codes += ", ";
          }
          codes += `${level} = ${numberToCode(level)}`;
        }
        showMessage("Info", codes);
      }

      if (!e.shiftKey) {
        switch (e.key) {
          case "h":
            showWhatBlueBallHas();
            break;
          case "l":
            // Move a 2-step stairs to the left
            pressKeysSequentially("qaeda");
            break;
          case "r":
            // Move a 2-step stairs to the right
            pressKeysSequentially("edqad");
            break;
          default:
            break;
        }
      } else {
        switch (e.key) {
          case "C":
            if (globalVars.uf) {
              showMessage("Info", `Level ${gameVars.currentLevel}: ${numberToCode(gameVars.currentLevel)}`);
            }
            break;
          case "D":
            if (globalVars.uf) {
              globalVars.debug = !globalVars.debug;
              updateGameCanvas();
            }
            break;
          case "H":
            hint(gameVars);
            break;
          case "L":
            // Move a 3-step stairs to the left
            pressKeysSequentially("qqaddedaqaeda");
            break;
          case "N":
            // Next level
            if (globalVars.uf) {
              await initLevel(gameVars.currentLevel + 1);
            }
            break;
          case "P":
            // Previous level
            if (globalVars.uf) {
              await initLevel(gameVars.currentLevel - 1);
            }
            break;
          case "R":
            // Move a 3-step stairs to the right
            pressKeysSequentially("eedaaqadedqad");
            break;
          case "V":
            variables = `brownCountTo: ${gameVars.brownCountTo}, `;
            variables += `conveyorBeltCountTo: ${gameVars.conveyorBeltCountTo}, darkPercentage: ${gameVars.darkPercentage}, `;
            variables += `disappearingStonesCountTo: ${gameVars.disappearingStonesCountTo}, elevatorCountTo: ${gameVars.elevatorCountTo}, `;
            variables += `fishCountTo: ${gameVars.fishCountTo}, moverCountTo: ${gameVars.moverCountTo}, `;
            variables += `pinkCountTo: ${gameVars.pinkCountTo}, pistonsRepeatFastModeCountTo: ${gameVars.pistonsRepeatFastModeCountTo}, pushersCountTo: ${gameVars.pushersCountTo}, `;
            variables += `stonePattern: ${gameVars.stonePattern}, tropicalFishCountToOverride: ${gameVars.tropicalFishCountToOverride}, `;
            variables += `userInt1: ${gameVars.userInt1}, userInt2: ${gameVars.userInt2}, `;
            variables += `userInt3: ${gameVars.userInt3}, userInt4: ${gameVars.userInt4}`;
            if (globalVars.uf) {
              variables = JSON.stringify(gameVars);
            }
            showMessage("Variables", variables);
            break;
          default:
            break;
        }
      }
    }
    kPressed = ((e.key === "k") || (e.key === "K"));

    dropPressed = (e.shiftKey && (e.key.toUpperCase() === "D"));

    // Extra check
    if (checkMagnets(gameInfo)) {
      playSound("magnet");
    }
  }

  function handleResize() {
    updateGameCanvas();
    updateCreateLevelCanvas();
  }

  async function tryAgain() {
    async function again() {
      if ((gameVars.currentLevel === 9999) && !memoryIsEmpty(3)) {
        await handleLoadFromMemory(3);
        clearPlayedNotes();
        fixDoors(gameInfo);
        updateGameInfo(gameData, gameInfo);
        resetTime();
      } else {
        await initLevel(gameVars.currentLevel);
      }
    }

    if (getSettings().lessQuestions) {
      again();
    } else {
      const confirm = await showConfirm("Question", "Initialize level?");
      if (confirm === "YES") {
        again();
      }
    }
  }

  function saveUndo(action, type, obj = null) {
    // type
    // bgcolors, fgcolors, ignorepattern, level, move, single
    let idx = -1;
    redoPossible = false;
    if (type === "level") {
      saveToMemory(gameData, backData, gameInfo, gameVars, 4);
      for (let i = 0; i < undoBuffer.length; i++) {
        if (undoBuffer[i].type === "level") {
          idx = i;
        }
        if (idx >= 0) {
          // There can only be one item with type level
          undoBuffer.splice(0, idx + 1);
        }
      }
    }
    while (undoBuffer.length >= 10) {
      undoBuffer.splice(0, 1);
    }
    const undoItem = {
      action,
      type,
      objString: JSON.stringify(obj)
    };
    undoBuffer.push(undoItem);
  }

  function startGameClock(audioCtx, runGameScheduler, intervalTimeMs) {
    // FOR MUSIC
    const step = intervalTimeMs / 1000;
    let nextTime = audioCtx.currentTime + step;
    let stopped = false;

    function tick() {
      if (stopped) return;

      const now = audioCtx.currentTime;

      // Catch up missed ticks
      while (nextTime <= now) {
        runGameScheduler(nextTime);
        nextTime += step;
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);

    return function stopGameClock() {
      stopped = true;
    };
  }

  function startRenderLoop(audioCtx, renderFrame, intervalMs = 50) {
    let stopped = false;

    async function loop() {
      if (stopped) return;

      const t = audioCtx.currentTime; // authoritative time
      renderFrame(t);

      // schedule next call
      await new Promise(resolve => setTimeout(resolve, intervalMs));
      loop();
    }

    loop();

    return () => { stopped = true; };
  }

  useEffect(() => {
    //console.log(`DEBUG: useEffect`);
    if (globalVars.balPageLoading || !gameCanvas.current) return;
    globalVars.balPageLoading = true;
    const abortCtrl = new AbortController();
    //const intervalRef = { current: null };

    const audioCtx = getAudioContext();

    const waitForRefsAndInit = () => {
      if (!cbArrowButtons.current || !cbCreateLevel.current || !cbQuestions.current) {
        requestAnimationFrame(waitForRefsAndInit);
        return;
      }

      // Now refs are guaranteed to exist
      cbArrowButtons.current.checked = getSettings().arrowButtons;
      cbCreateLevel.current.checked = false;
      cbQuestions.current.checked = getSettings().lessQuestions;
      cbMusic.current.value = getSettings().music.toString();
      cbSound.current.value = getSettings().sound.toString();
      cbUseBrowserAudioValues.current.checked = getSettings().useBrowserAudioValues;
    };

    waitForRefsAndInit();


    const start = async () => {
      //console.log("DEBUG: Start audio");
      if (audioCtx.state !== "running") {
        await audioCtx.resume();
        if (audioCtx.state !== "running") return;
      }

      //console.log("DEBUG: Start schedulers");
      startSchedulers(
        audioCtx,
        startGameClock,
        startRenderLoop,
        runMusicScheduler,
        runGameScheduler,
        schedulerTime
      );
    };

    start();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopSchedulers();
      } else {
        start();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    (async () => {
      try {
        await initDB();
        if (abortCtrl.signal.aborted) return;

        if (!initialized) {
          initialized = true;
          globalVars.createLevel = false;
          globalVars.patternImg01 = await loadImage('/pattern01.jpg');
          globalVars.patternImg02 = await loadImage('/pattern02.jpg');
          globalVars.patternImg03 = await loadImage('/pattern03.jpg');
          globalVars.patternImg04 = await loadImage('/pattern04.jpg');
          globalVars.patternImg05 = await loadImage('/pattern05.jpg');
          globalVars.patternImg06 = await loadImage('/pattern06.jpg');
          globalVars.patternImg07 = await loadImage('/pattern07.jpg');
          globalVars.patternImg08 = await loadImage('/pattern08.jpg');
          globalVars.patternImg09 = await loadImage('/pattern09.jpg');
          globalVars.patternImg10 = await loadImage('/pattern10.jpg');
          loadSettings();
          cbArrowButtons.current.checked = getSettings().arrowButtons;
          cbCreateLevel.current.checked = false;
          cbQuestions.current.checked = getSettings().lessQuestions;
          cbMusic.current.value = getSettings().music.toString();
          cbSound.current.value = getSettings().sound.toString();
          cbUseBrowserAudioValues.current.checked = getSettings().useBrowserAudioValues;
          gameVars.currentLevel = 200;
          await loadProgress(gameVars);

          if (globalVars.uf) {
            gameVars.currentLevel = 0;
          }

          const clickedLevel = handleClickedLevel();
          if (clickedLevel >= 0) {
            gameVars.currentLevel = clickedLevel;
          }

          await initLevel(gameVars.currentLevel);
        }

        const clickedLevel = handleClickedLevel();
        if (clickedLevel >= 0) {
          await initLevel(clickedLevel);
        }

        updateProgressText();
        updateGameButtonsDisplay();
        updateCreateLevelCanvasDisplay();
        updateMenuItemsDisplay();
        updateGameCanvas();
        updateGreen();
        window.addEventListener("resize", handleResize);
        //intervalRef.current = setInterval(runGameScheduler, schedulerTime());
      } catch (err) {
        console.error('Loading Bal page failed', err);
      } finally {
        globalVars.balPageLoading = false;
      }
    })();

    return () => {
      abortCtrl.abort();
      globalVars.balPageLoading = false;
      window.removeEventListener("resize", handleResize);
      //if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stopSchedulers();
      if (initialized) {
        closeAudio();
      }
      initialized = false;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function updateCreateLevelCanvasDisplay() {
    createLevelCanvas.current.style.display = globalVars.createLevel ? "block" : "none";
  }

  function updateGameButtonsDisplay() {
    elementGameButtons.current.style.display = (getSettings().arrowButtons && !globalVars.createLevel) ? "block" : "none";
    actionButtonRef.current.style.display = (gameInfo.action === "") ? "inline" : "none";
    if (ignoreGravity) {
      arrowButtonDownLeft.current.style.display = (gameInfo.action !== "") ? "inline" : "none";
      arrowButtonDownRight.current.style.display = (gameInfo.action !== "") ? "inline" : "none";
      arrowButtonUpLeft.current.style.display = "inline";
      arrowButtonUpRight.current.style.display = "inline";
    } else {
      arrowButtonDownLeft.current.style.display = ((gameVars.gravity === "up") || (gameInfo.action !== "")) ? "inline" : "none";
      arrowButtonDownRight.current.style.display = ((gameVars.gravity === "up") || (gameInfo.action !== "")) ? "inline" : "none";
      arrowButtonUpLeft.current.style.display = ((gameVars.gravity === "down") || (gameInfo.action !== "")) ? "inline" : "none";
      arrowButtonUpRight.current.style.display = ((gameVars.gravity === "down") || (gameInfo.action !== "")) ? "inline" : "none";
    }
  }

  function updateMenuItemsDisplay() {
    levelSetting.current.style.display = (globalVars.createLevel) ? "block" : "none";
    newLevel.current.style.display = (globalVars.createLevel) ? "block" : "none";
    insertColumn.current.style.display = (globalVars.createLevel) ? "block" : "none";
    addColumns.current.style.display = (globalVars.createLevel) ? "block" : "none";
    insertRow.current.style.display = (globalVars.createLevel) ? "block" : "none";
    addRows.current.style.display = (globalVars.createLevel) ? "block" : "none";
    deleteColumn.current.style.display = (globalVars.createLevel) ? "block" : "none";
    deleteRow.current.style.display = (globalVars.createLevel) ? "block" : "none";
    undo.current.style.display = (globalVars.createLevel) ? "block" : "none";
    redo.current.style.display = (globalVars.createLevel) ? "block" : "none";

    overview.current.style.display = (!globalVars.createLevel) ? "block" : "none";
    loadLevel.current.style.display = (!globalVars.createLevel) ? "block" : "none";
    loadRandom.current.style.display = (!globalVars.createLevel) ? "block" : "none";
    exportProgressRef.current.style.display = (!globalVars.createLevel) ? "block" : "none";
    importProgressRef.current.style.display = (!globalVars.createLevel) ? "block" : "none";
    tryAgainButton.current.style.display = (!globalVars.createLevel) ? "block" : "none";
  }

  function updateProgressText() {
    setProgressText(`${displayLevelNumber(gameVars.currentLevel, true)} (Solved: ${solvedLevels.length} of ${numberOfLevels()})`);
  }

  function updateGreen() {
    setGreen(gameInfo.greenBalls);
    if (globalVars.isInOtherWorld) {
      globalVars.otherWorldGreen = gameInfo.greenBalls;
    } else {
      globalVars.thisWorldGreen = gameInfo.greenBalls;
    }
  }

  function updateCreateLevelCanvas() {
    if (!createLevelCanvas.current) return;

    const displayWidth = createLevelCanvas.current.clientWidth;
    const displayHeight = createLevelCanvas.current.clientHeight;
    if (
      createLevelCanvas.current.width !== displayWidth ||
      createLevelCanvas.current.height !== displayHeight
    ) {
      createLevelCanvas.current.width = displayWidth;
      createLevelCanvas.current.height = displayHeight;
    }

    ctx = createLevelCanvas.current.getContext("2d");
    const elements = {
      elementFreezeGun: elementFreezeGun.current,
      elementMusicNote: elementMusicNote.current,
      elementPattern: elementPattern.current,
      elementRedFishLeft: elementRedFishLeft.current,
      elementRedFishRight: elementRedFishRight.current,
      elementSlowDownYellow: elementSlowDownYellow.current,
    };
    const status = {
      gameOver: false,
      laser: null,
    };
    ctx.clearRect(0, 0, createLevelCanvas.current.width, createLevelCanvas.current.height);
    drawLevel(
      createLevelCanvas.current,
      ctx,
      backDataMenu,
      gameDataMenu,
      elements,
      status,
      gameInfoMenu,
      gameVarsMenu,
      { color: "white", dash: [] },
      null,
      true
    );
  }

  function updateGameCanvas() {
    if (!gameCanvas.current) return;

    const displayWidth = gameCanvas.current.clientWidth;
    const displayHeight = gameCanvas.current.clientHeight;
    if (
      gameCanvas.current.width !== displayWidth ||
      gameCanvas.current.height !== displayHeight
    ) {
      gameCanvas.current.width = displayWidth;
      gameCanvas.current.height = displayHeight;
    }

    ctx = gameCanvas.current.getContext("2d");
    const elements = {
      elementFreezeGun: elementFreezeGun.current,
      elementMusicNote: elementMusicNote.current,
      elementPattern: elementPattern.current,
      elementRedFishLeft: elementRedFishLeft.current,
      elementRedFishRight: elementRedFishRight.current,
      elementSlowDownYellow: elementSlowDownYellow.current,
    };
    const status = {
      gameOver: gameVars.gameOver,
      laser: gameVars.laser,
    };
    ctx.clearRect(0, 0, gameCanvas.current.width, gameCanvas.current.height);
    drawLevel(
      gameCanvas.current,
      ctx,
      backData,
      gameData,
      elements,
      status,
      gameInfo,
      gameVars,
      (globalVars.createLevel && createLevelRaster) ? { color: "#777777", dash: [2, 2] } : null,
      createLevelSelectedCell,
      false
    );
  }

  function buttonAction() {
    handleKeyDown1({ key: " ", shiftKey: false });
  }

  function buttonDown() {
    handleKeyDown1({ key: "s", shiftKey: false });
  }

  function buttonDownLeft() {
    handleKeyDown1({ key: "z", shiftKey: false });
  }

  function buttonDownRight() {
    handleKeyDown1({ key: "c", shiftKey: false });
  }

  function buttonLeft() {
    handleKeyDown1({ key: "a", shiftKey: false });
  }

  function buttonRight() {
    handleKeyDown1({ key: "d", shiftKey: false });
  }

  function buttonUp() {
    handleKeyDown1({ key: "w", shiftKey: false });
  }

  function buttonUpLeft() {
    handleKeyDown1({ key: "q", shiftKey: false });
  }

  function buttonUpRight() {
    handleKeyDown1({ key: "e", shiftKey: false });
  }

  function buttonSelect() {
    handleKeyDown1({ key: "b", shiftKey: false });
  }

  async function handleGameCanvasClick(e) {
    let fish = null;
    let idx = -1;
    let info = "";
    let move = false;
    let msg = "";
    let newValue = "";

    if (!gameData || !backData) {
      return;
    }
    if ((gameData.length < 1) || (backData.length < 1)) {
      return;
    }

    const gameRows = gameData.length;
    const gameColumns = gameData[0].length;
    let rows = gameRows;
    let columns = gameColumns;
    if ((!globalVars.createLevel && (gameVars.displaySize.columns > 0) && (gameVars.displaySize.rows > 0) && (gameVars.displaySize.columns <= gameColumns) && (gameVars.displaySize.rows <= gameRows)) ||
      (globalVars.createLevel && (globalVars.createLevelZoom > 0))) {
      if (globalVars.createLevel) {
        rows = Math.ceil(gameRows / Math.pow(2, globalVars.createLevelZoom));
        columns = Math.ceil(gameColumns / Math.pow(2, globalVars.createLevelZoom));
      } else {
        rows = gameVars.displaySize.rows;
        columns = gameVars.displaySize.columns;
      }
    }

    if (!globalVars.createLevel && (gameVars.displaySize.columns > 0) && (gameVars.displaySize.rows > 0) && (gameVars.displaySize.columns <= gameColumns) && (gameVars.displaySize.rows <= gameRows)) {
      rows = gameVars.displaySize.rows;
      columns = gameVars.displaySize.columns;
    }


    let size1 = gameCanvas.current.width / columns;
    let size2 = gameCanvas.current.height / rows;

    if (size2 < size1) {
      size1 = size2;
    }
    size1 = Math.trunc(size1);
    let gameWidth = columns * size1;
    let gameHeight = rows * size1;
    let leftMargin = Math.trunc((gameCanvas.current.width - gameWidth) / 2);
    let topMargin = Math.trunc(gameCanvas.current.height - gameHeight);

    let rect = gameCanvas.current.getBoundingClientRect();
    let x = e.clientX - rect.left - leftMargin;
    let y = e.clientY - rect.top - topMargin;

    let oneSelected = true;
    let singleCellAction = false;
    let xmin = -1;
    let ymin = -1;
    let xmax = -1;
    let ymax = -1;

    let column = Math.floor(x / size1) + gameVars.scroll.x;
    let row = Math.floor(y / size1) + gameVars.scroll.y;

    if ((column < 0) || (column >= gameColumns) || (row < 0) || (row >= gameRows)) {
      return;
    }

    if (globalVars.createLevel) {
      // CREATE
      if (!e.altKey && !e.ctrlKey && (e.shiftKey || (createLevelObject === -2))) {
        // SELECT
        createLevelSelectedCell = { x: column, y: row };
        updateGameCanvas();
        fillMenu(2);
        updateCreateLevelCanvas();
        return;
      }
      if (!e.altKey && !e.ctrlKey && !e.shiftKey) {
        switch (createLevelObject) {
          case -4:
            showMessage("Position", `X=${column}, Y=${row}, Width=${gameData[0].length}, Height=${gameData.length} `);
            return;
          case -5:
            info = getInfoByCoordinates(backData, gameData, gameInfo, column, row, true);
            if (info !== "") {
              showMessage("Info", info);
            }
            return;
          default:
            break;
        }
      }
      if (!e.shiftKey) {
        move = ((createLevelMenu === menuToNumber("select")) && (createLevelObject === 2095));
        xmin = column;
        xmax = xmin;
        ymin = row;
        ymax = ymin;
        if (e.ctrlKey && (createLevelSelectedCell !== null) && !move) {
          if (column > createLevelSelectedCell.x) {
            xmin = createLevelSelectedCell.x;
            xmax = column;
          } else {
            xmin = column;
            xmax = createLevelSelectedCell.x;
          }
          if (row > createLevelSelectedCell.y) {
            ymin = createLevelSelectedCell.y;
            ymax = row;
          } else {
            ymin = row;
            ymax = createLevelSelectedCell.y;
          }
        }
        oneSelected = ((xmin === xmax) && (ymin === ymax));
        if (oneSelected) {
          // Single cell
          singleCellAction = true;
          switch (createLevelObject) {
            case 2:
              if ((gameInfo.blueBall.x >= 0) && (gameInfo.blueBall.y >= 0)) {
                saveUndo("Move blue ball", "move", { x1: column, y1: row, x2: gameInfo.blueBall.x, y2: gameInfo.blueBall.y });
                singleCellAction = false;
              }
              break;
            case 37:
              if ((gameInfo.detonator.x >= 0) && (gameInfo.detonator.y >= 0)) {
                saveUndo("Move detonator", "move", { x1: column, y1: row, x2: gameInfo.detonator.x, y2: gameInfo.detonator.y });
                singleCellAction = false;
              }
              break;
            case 132:
              // Not possible yet in level creator
              if ((gameInfo.travelGate.x >= 0) && (gameInfo.travelGate.y >= 0)) {
                saveUndo("Move travel gate", "move", { x1: column, y1: row, x2: gameInfo.travelGate.x, y2: gameInfo.travelGate.y });
                singleCellAction = false;
              }
              break;
            case 2140:
            case 2141:
              // Ignore stone pattern
              singleCellAction = false;
              break;
            default:
              break;
          }
          if ((createLevelMenu === menuToNumber("backgroundcolors")) || (createLevelMenu === menuToNumber("foregroundcolors"))) {
            if ((createLevelObject >= 2052) && (createLevelObject <= 2083)) {
              singleCellAction = false;
            }
          }
          if (move) {
            singleCellAction = false;
          }
          if (singleCellAction) {
            saveUndo("Single cell action", "single", saveCellForUndo(backData, gameData, gameInfo, column, row));
          }
        } else {
          // Multiple cells
          if (createLevelMenu === menuToNumber("backgroundcolors") && (createLevelObject >= 2052) && (createLevelObject <= 2083)) {
            if (createLevelObject === 2083) {
              saveUndo("Delete background colors", "bgcolors", { colors: gameVars.bgcolor });
              deleteColors(gameVars.bgcolor, xmin, ymin, xmax - xmin + 1, ymax - ymin + 1);
            } else {
              saveUndo("Change background colors", "bgcolors", { colors: gameVars.bgcolor });
              changeColors(gameVars.bgcolor, xmin, ymin, xmax - xmin + 1, ymax - ymin + 1, createLevelObject - 2052);
            }
            updateGameCanvas();
            return;
          }
          if (createLevelMenu === menuToNumber("foregroundcolors") && (createLevelObject >= 2052) && (createLevelObject <= 2083)) {
            if (createLevelObject === 2083) {
              saveUndo("Delete foreground colors", "fgcolors", { colors: gameVars.fgcolor });
              deleteColors(gameVars.fgcolor, xmin, ymin, xmax - xmin + 1, ymax - ymin + 1);
            } else {
              saveUndo("Change foreground colors", "fgcolors", { colors: gameVars.fgcolor });
              changeColors(gameVars.fgcolor, xmin, ymin, xmax - xmin + 1, ymax - ymin + 1, createLevelObject - 2052);
            }
            updateGameCanvas();
            return;
          }
          if (createLevelMenu === menuToNumber("stones") && (createLevelObject === 2140)) {
            saveUndo("Ignore stone pattern by area", "ignorepattern", { list: gameVars.ignorePattern });
            changeIgnoreByArea(gameVars, xmin, ymin, xmax - xmin + 1, ymax - ymin + 1, true);
            updateGameCanvas();
            return;
          }
          if (createLevelMenu === menuToNumber("stones") && (createLevelObject === 2141)) {
            saveUndo("Remove ignore stone pattern by area", "ignorepattern", { list: gameVars.ignorePattern });
            changeIgnoreByArea(gameVars, xmin, ymin, xmax - xmin + 1, ymax - ymin + 1, false);
            updateGameCanvas();
            return;
          }
          saveUndo("Multiple cells action", "level");
        }

        for (let r = ymin; r <= ymax; r++) {
          for (let c = xmin; c <= xmax; c++) {
            row = r;
            column = c;
            msg = "";

            if (createLevelObject >= 2000) {
              if (createLevelObject === 2144) {
                msg = setProp(gameData, gameInfo, column, row, "activeSides", createLevelSides, oneSelected);
              }
              if (createLevelObject === 2304) {
                msg = setProp(gameData, gameInfo, column, row, "canFall", createLevelCanFall, oneSelected);
              }
              if (createLevelObject === 2307) {
                msg = setProp(gameData, gameInfo, column, row, "canJumpHigh", createLevelCanJumpHigh, oneSelected);
              }
              if (createLevelObject === 2316) {
                msg = setProp(gameData, gameInfo, column, row, "canSwim", createLevelCanSwim, oneSelected);
              }
              if (createLevelObject === 2214) {
                msg = setProp(gameData, gameInfo, column, row, "color", createLevelColor, oneSelected);
              }
              if (createLevelObject === 2302) {
                msg = setProp(gameData, gameInfo, column, row, "combustible", createLevelCombustible, oneSelected);
              }
              if (createLevelObject === 2301) {
                msg = setProp(gameData, gameInfo, column, row, "delIfNearSameId", createLevelDelIfNearSameId, oneSelected);
              }
              if ((createLevelObject === 2133) && (createLevelDirection !== "")) {
                msg = setProp(gameData, gameInfo, column, row, "direction", createLevelDirection, oneSelected);
              }
              if (createLevelObject === 2312) {
                msg = setProp(gameData, gameInfo, column, row, "elecDie", createLevelElecDie, oneSelected);
              }
              if (createLevelObject === 2303) {
                msg = setProp(gameData, gameInfo, column, row, "gameOverMode", createLevelGameOverMode, oneSelected);
              }
              if (createLevelObject === 2145) {
                msg = setProp(gameData, gameInfo, column, row, "gameTicks", createLevelTicks, oneSelected);
              }
              if ((createLevelObject >= 2001) && (createLevelObject <= 2032)) {
                msg = setProp(gameData, gameInfo, column, row, "group", createLevelObject - 2000, oneSelected);
              }
              if (createLevelObject === 2221) {
                msg = setProp(gameData, gameInfo, column, row, "group2", createLevelGroup2, oneSelected);
              }
              if (createLevelObject === 2300) {
                msg = setProp(gameData, gameInfo, column, row, "id", createLevelId, oneSelected);
              }
              if (createLevelObject === 2092) {
                msg = setProp(gameData, gameInfo, column, row, "mode", createLevelMode, oneSelected);
              }
              if (createLevelObject === 2208) {
                msg = setProp(gameData, gameInfo, column, row, "movable", createLevelMovable, oneSelected);
              }
              if (createLevelObject === 2313) {
                msg = setProp(gameData, gameInfo, column, row, "movableByForce", createLevelMovableByForce, oneSelected);
              }
              if (createLevelObject === 2314) {
                msg = setProp(gameData, gameInfo, column, row, "spikeDie", createLevelSpikeDie, oneSelected);
              }
              if (createLevelObject === 2223) {
                msg = setProp(gameData, gameInfo, column, row, "randomChance", createLevelRandomChance, oneSelected);
              }
              if (createLevelObject === 2215) {
                msg = setProp(gameData, gameInfo, column, row, "range", createLevelRange, oneSelected);
              }
              if (createLevelObject === 2212) {
                msg = setProp(gameData, gameInfo, column, row, "repeat", createLevelRepeat, oneSelected);
              }
              if (createLevelObject === 2306) {
                let targetX = -1;
                let targetY = -1;
                idx = findElementByCoordinates(column, row, gameInfo.userObjects);
                if (idx >= 0) {
                  targetX = column;
                  targetY = row;
                }
                if ((targetX >= 0) && (targetY >= 0)) {
                  msg = setProp(gameData, gameInfo, column, row, "targetX", targetX, oneSelected);
                  if (msg !== "") {
                    msg += " ";
                  }
                  msg += setProp(gameData, gameInfo, column, row, "targetY", targetY, oneSelected);
                }
              }
              if (createLevelObject === 2315) {
                msg = setProp(gameData, gameInfo, column, row, "waterDie", createLevelWaterDie, oneSelected);
              }

              if (createLevelObject === 2202) {
                if (changeDisplay(gameData, gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a detector, a flamethrower or a music box to change the display.");
                  }
                }
              }
              if ((createLevelObject === 2148) && (createLevelChangerColors !== "")) {
                if (changeChangerColors(gameInfo, column, row, createLevelChangerColors) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a changer to set valid colors.");
                  }
                }
              }
              if (createLevelObject === 2149) {
                if (changePalette(gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a tropical fish, a sea anemone or a user object to change the palette.");
                  }
                }
              }
              if (createLevelObject === 2150) {
                if (changeStripes(gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a tropical fish to change the stripes on the body.");
                  }
                }
              }
              if (createLevelObject === 2213) {
                if (changeTailStripes(gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a tropical fish to change the stripes on the tail.");
                  }
                }
              }
              if (createLevelObject === 2151) {
                if (changeShape(gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a tropical fish, a sea anemone or a user object to change the shape.");
                  }
                }
              }
              if (createLevelObject === 2152) {
                if (changeTail(gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a tropical fish to change the tail.");
                  }
                }
              }
              if (createLevelObject === 2153) {
                if (changeFins(gameInfo, column, row, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a tropical fish to change the fins.");
                  }
                }
              }
              if ((createLevelObject >= 2154) && (createLevelObject <= 2178)) {
                deleteIfLava(backData, gameInfo, column, row);
                deleteIfSeaAnemone(backData, gameInfo, column, row);
                deleteIfPurpleTeleport(backData, gameInfo, column, row);
                addObject(backData, gameData, gameInfo, column, row, 243);
                idx = findElementByCoordinates(column, row, gameInfo.tropicalFish);
                if (idx >= 0) {
                  fish = gameInfo.tropicalFish[idx];
                  switch (createLevelObject) {
                    case 2154:
                      presetTropicalFish(fish, "clownfish");
                      break;
                    case 2155:
                      presetTropicalFish(fish, "redtailshark");
                      break;
                    case 2156:
                      presetTropicalFish(fish, "juvenilegoldentrevally");
                      break;
                    case 2157:
                      presetTropicalFish(fish, "yellowtailaceicichlid");
                      break;
                    case 2158:
                      presetTropicalFish(fish, "siamesealgaeeater");
                      break;
                    case 2159:
                      presetTropicalFish(fish, "yellowtaildamselfish");
                      break;
                    case 2160:
                      presetTropicalFish(fish, "zebraangelfish");
                      break;
                    case 2161:
                      presetTropicalFish(fish, "smallmouthgrunt");
                      break;
                    case 2162:
                      presetTropicalFish(fish, "bicoloranthias");
                      break;
                    case 2163:
                      presetTropicalFish(fish, "bluediamonddiscus");
                      break;
                    case 2164:
                      presetTropicalFish(fish, "orangereddiscus");
                      break;
                    case 2165:
                      presetTropicalFish(fish, "blackneontetra");
                      break;
                    case 2166:
                      presetTropicalFish(fish, "yellowtang");
                      break;
                    case 2167:
                      presetTropicalFish(fish, "purpletang");
                      break;
                    case 2168:
                      presetTropicalFish(fish, "brighamssnapper");
                      break;
                    case 2169:
                      presetTropicalFish(fish, "bluechromis");
                      break;
                    case 2170:
                      presetTropicalFish(fish, "yellowfintuna");
                      break;
                    case 2171:
                      presetTropicalFish(fish, "rustyjobfish");
                      break;
                    case 2172:
                      presetTropicalFish(fish, "electriccatfish");
                      break;
                    case 2173:
                      presetTropicalFish(fish, "bandedtilapia");
                      break;
                    case 2174:
                      presetTropicalFish(fish, "rainbowrunner");
                      break;
                    case 2175:
                      presetTropicalFish(fish, "caribbeanreefshark");
                      break;
                    case 2176:
                      presetTropicalFish(fish, "flagtailprochilodus");
                      break;
                    case 2177:
                      presetTropicalFish(fish, "longtailredsnapper");
                      break;
                    case 2178:
                      presetTropicalFish(fish, "albinoangelfish");
                      break;
                    default:
                      break;
                  }
                }
              }
              if (createLevelObject >= 2308 && createLevelObject <= 2311) {
                if (changeParameter(gameInfo, column, row, createLevelObject - 2307, e.altKey) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a user object to change the parameter.");
                  }
                }
              }
              if (createLevelMenu === menuToNumber("select")) {
                if (createLevelSelectedCell !== null) {
                  switch (createLevelObject) {
                    case 2095:
                      moveSelectedObject(createLevelSelectedCell, "position", { x: column, y: row }, true);
                      break;
                    case 2096:
                      if ((createLevelSelectedCell.x !== column) || (createLevelSelectedCell.y !== row)) {
                        copyCell(backData, gameData, gameInfo, createLevelSelectedCell.x, createLevelSelectedCell.y, column, row);
                      }
                      break;
                    default:
                      break;
                  }
                }
              }

              if (createLevelMenu === menuToNumber("answerballs")) {
                let idx = -1;
                let obj = null;
                if (createLevelEdit && [2142, 2143].includes(createLevelObject)) {
                  if (!oneSelected) {
                    break;
                  }
                  const objectNumber = getGameDataValue(gameData, column, row);
                  if ((createLevelObject === 2142 && objectNumber !== 241) ||
                    (createLevelObject === 2143 && ![241, 242, 243, 245, 263].includes(objectNumber))) {
                    continue;
                  }
                  if (createLevelObject === 2142) {
                    idx = findElementByCoordinates(column, row, gameInfo.questionStones);
                    if (idx >= 0) {
                      obj = gameInfo.questionStones[idx];
                    }
                  }
                  if (createLevelObject === 2143) {
                    if (objectNumber === 241) {
                      idx = findElementByCoordinates(column, row, gameInfo.questionStones);
                      if (idx >= 0) {
                        obj = gameInfo.questionStones[idx];
                      }
                    }
                    if (objectNumber === 242 || objectNumber === 245) {
                      idx = findElementByCoordinates(column, row, gameInfo.answerBalls);
                      if (idx >= 0) {
                        obj = gameInfo.answerBalls[idx];
                      }
                    }
                    if (objectNumber === 243) {
                      idx = findElementByCoordinates(column, row, gameInfo.tropicalFish);
                      if (idx >= 0) {
                        obj = gameInfo.tropicalFish[idx];
                      }
                    }
                    if (objectNumber === 263) {
                      idx = findElementByCoordinates(column, row, gameInfo.userObjects);
                      if (idx >= 0) {
                        obj = gameInfo.userObjects[idx];
                      }
                    }
                  }
                  if (obj === null) {
                    continue;
                  }
                }
                if (createLevelObject === 2142) {
                  if (createLevelEdit) {
                    newValue = await showInput("Question stones", "Question", obj.question);
                    if (newValue === null) {
                      newValue = "";
                      continue;
                    }
                    obj.question = newValue.trim();
                  } else {
                    msg = setProp(gameData, gameInfo, column, row, "question", createLevelQuestion, oneSelected);
                  }
                }
                if (createLevelObject === 2143) {
                  if (createLevelEdit) {
                    newValue = await showInput("Question stones / Answer balls / Tropical fish / User objects", "Answer", obj.answer);
                    if (newValue === null) {
                      newValue = "";
                      continue;
                    }
                    obj.answer = newValue.trim();
                  } else {
                    msg = setProp(gameData, gameInfo, column, row, "answer", createLevelAnswer, oneSelected);
                  }
                }

                if (createLevelObject === 2201) {
                  if (changeStyle(gameInfo, column, row, createLevelQuestionStyle) === -1) {
                    if (oneSelected) {
                      showMessage("Info", "Click on a question stone to set the style.");
                    }
                  }
                }
              }

              if ((createLevelMenu === menuToNumber("redballs")) && (createLevelObject >= 2045) && (createLevelObject <= 2047)) {
                if (changeIntelligence(gameData, gameInfo, column, row, createLevelObject - 2045) === -1) {
                  if (oneSelected) {
                    showMessage("Info", "Click on a red ball to set the intelligence.");
                  }
                }
              }

              if (createLevelMenu === menuToNumber("elevators")) {
                if (createLevelObject === 2039) {
                  if (changeMoverInverted(gameInfo, column, row) === -1) {
                    if (oneSelected) {
                      showMessage("Info", "Click on a mover to toggle between inverted and not inverted.");
                    }
                  }
                }
              }

              if (createLevelMenu === menuToNumber("pistons")) {
                if (createLevelObject === 2038) {
                  if (changePistonSticky(gameInfo, column, row) === -1) {
                    if (oneSelected) {
                      showMessage("Info", "Click on a piston to toggle between sticky and not sticky.");
                    }
                  }
                }
                if (createLevelObject === 2039) {
                  if (changePistonInverted(gameInfo, column, row) === -1) {
                    if (oneSelected) {
                      showMessage("Info", "Click on a piston to toggle between inverted and not inverted.");
                    }
                  }
                }
              }

              if (createLevelMenu === menuToNumber("detectors")) {
                let detector = null;
                if (createLevelEdit && [2205, 2206, 2210].includes(createLevelObject)) {
                  if (!oneSelected) {
                    break;
                  }
                  const objectNumber = getGameDataValue(gameData, column, row);
                  if (objectNumber !== 255) {
                    continue;
                  }
                  const idx = findElementByCoordinates(column, row, gameInfo.detectors);
                  if (idx < 0) {
                    continue;
                  }
                  detector = gameInfo.detectors[idx];
                }
                if (createLevelObject === 2203) {
                  if (changeMessage(gameInfo, column, row, createLevelMessage) === -1) {
                    if (oneSelected) {
                      showMessage("Info", "Click on a detector to change the message.");
                    }
                  }
                }
                if (createLevelObject === 2204) {
                  msg = setProp(gameData, gameInfo, column, row, "target", createLevelTarget, oneSelected);
                }
                if (createLevelObject === 2205) {
                  if (createLevelEdit) {
                    newValue = await showInput("Detectors", "Condition", detector.condition);
                    if (newValue === null) {
                      newValue = "";
                      continue;
                    }
                    detector.condition = newValue.trim();
                  } else {
                    msg = setProp(gameData, gameInfo, column, row, "condition", createLevelCondition, oneSelected);
                  }
                }
                if (createLevelObject === 2206) {
                  if (createLevelEdit) {
                    if (detector.target !== "command") {
                      continue;
                    }
                    newValue = await showInput("Detectors", "Command", detector.value);
                    if (newValue === null) {
                      newValue = "";
                      continue;
                    }
                    detector.value = newValue.trim();
                  } else {
                    if (changeCommand(gameInfo, column, row, createLevelCommand) === -1) {
                      if (oneSelected) {
                        showMessage("Info", "Click on a detector to change the command.");
                      }
                    }
                  }
                }
                if (createLevelObject === 2210) {
                  if (createLevelEdit) {
                    newValue = await showInput("Detectors", "Event", detector.event);
                    if (newValue === null) {
                      newValue = "";
                      continue;
                    }
                    detector.event = newValue.trim();
                  } else {
                    msg = setProp(gameData, gameInfo, column, row, "event", createLevelEvent, oneSelected);
                  }
                }
                if (createLevelObject === 2207) {
                  msg = setProp(gameData, gameInfo, column, row, "oneTime", createLevelOneTime, oneSelected);
                }
                if (createLevelObject === 2209) {
                  msg = setProp(gameData, gameInfo, column, row, "sequence", createLevelSequence, oneSelected);
                }
                if (createLevelObject === 2211) {
                  msg = setProp(gameData, gameInfo, column, row, "oneCommand", createLevelOneCommand, oneSelected);
                }
              }

              if (createLevelMenu === menuToNumber("musicboxes")) {
                if ((createLevelObject >= 2104) && (createLevelObject <= 2119)) {
                  if (changeMusicBoxProperty(gameInfo, column, row, "note", ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5", "F5", "G5", "A5", "B5", "-", "_"][createLevelObject - 2104], globalVars.createLevelEditMode) === -1) {
                    showMessage("Info", "Click on a music box to set the note of it.");
                  }
                }

                if ([2034, 2035, 2103].includes(createLevelObject)) {
                  switch (createLevelObject) {
                    case 2034:
                      newValue = "top";
                      break;
                    case 2035:
                      newValue = "middle";
                      break;
                    case 2103:
                      newValue = "bottom";
                      break;
                    default:
                      break;
                  }
                  if (changeMusicBoxProperty(gameInfo, column, row, "part", newValue) === -1) {
                    showMessage("Info", "Click on a music box to set the part of it.");
                  }
                }

                if ((createLevelObject === 2131) && (createLevelTranspose !== 0)) {
                  if (transposeMusicBox(gameInfo, column, row, createLevelTranspose) === -1) {
                    showMessage("Info", "Click on a music box to transpose the notes.");
                  }
                }

                if ((createLevelObject === 2132) && instruments().includes(createLevelInstrument)) {
                  if (changeMusicBoxProperty(gameInfo, column, row, "instrument", createLevelInstrument) === -1) {
                    showMessage("Info", "Click on a music box to set the instrument of it.");
                  }
                }

                if ([2146, 2147].includes(createLevelObject)) {
                  switch (createLevelObject) {
                    case 2146:
                      newValue = 1;
                      break;
                    case 2147:
                      newValue = 2;
                      break;
                    default:
                      break;
                  }
                  if (changeMusicBoxProperty(gameInfo, column, row, "octaves", newValue) === -1) {
                    showMessage("Info", "Click on a music box to set the number of octaves.");
                  }
                }

                if ((createLevelObject === 2217) && (createLevelStepsPerMeasure > 0)) {
                  if (changeMusicBoxProperty(gameInfo, column, row, "stepspermeasure", createLevelStepsPerMeasure) === -1) {
                    showMessage("Info", "Click on a music box to set the number of steps per measure.");
                  }
                }

                if (createLevelObject === 2216) {
                  let musicBox = null;
                  if (!oneSelected) {
                    break;
                  }
                  const objectNumber = getGameDataValue(gameData, column, row);
                  if (objectNumber !== 157) {
                    continue;
                  }
                  const idx = findElementByCoordinates(column, row, gameInfo.musicBoxes);
                  if (idx < 0) {
                    continue;
                  }
                  musicBox = gameInfo.musicBoxes[idx];
                  const valuesPerMeasure = musicBox.stepsPerMeasure <= 0 ? 8 : musicBox.stepsPerMeasure;
                  const newNotes = await showInputNotes("Music boxes", "Notes (examples: C4, Bb3, F#4)", musicBox.notes, valuesPerMeasure);
                  if (newNotes !== null) {
                    musicBox.notes.splice(0, musicBox.notes.length, ...newNotes);
                  }
                }

                if (createLevelObject === 2218) {
                  if (changeMusicBoxProperty(gameInfo, column, row, "volume", createLevelVolume) === -1) {
                    showMessage("Info", "Click on a music box to set the volume.");
                  }
                }

              }

              if (createLevelMenu === menuToNumber("userobjects")) {
                let userObject = null;
                if (createLevelEdit && [2224, 2225, 2226, 2305].includes(createLevelObject)) {
                  if (!oneSelected) {
                    break;
                  }
                  const objectNumber = getGameDataValue(gameData, column, row);
                  if (objectNumber !== 263) {
                    continue;
                  }
                  const idx = findElementByCoordinates(column, row, gameInfo.userObjects);
                  if (idx < 0) {
                    continue;
                  }
                  userObject = gameInfo.userObjects[idx];
                }

                if (createLevelObject === 2224) {
                  if (createLevelEdit) {
                    const parameters = await getFourParameters(userObject.parameters);
                    if (parameters === null) {
                      continue;
                    }
                    changeParameters(gameInfo, column, row, parameters);
                  } else {
                    if (changeParameters(gameInfo, column, row, createLevelParameters) === -1) {
                      if (oneSelected) {
                        showMessage("Info", "Click on a user object to change the parameters.");
                      }
                    }
                  }
                }

                if ([2225, 2226, 2305].includes(createLevelObject)) {
                  const idx = [2225, 2226, 2305].indexOf(createLevelObject);
                  if (createLevelEdit) {
                    newValue = await showInput("User objects", `Color ${idx + 1}`, userObject[`color${idx + 1}`]);
                    if (newValue === null) {
                      newValue = "";
                      continue;
                    }
                    if (!checkColor(newValue.trim())) {
                      continue;
                    }
                    userObject[`color${idx + 1}`] = newValue.trim();
                  } else {
                    msg = setProp(gameData, gameInfo, column, row, `color${idx + 1}`, createLevelColors[idx], oneSelected);
                  }
                }

                if (createLevelObject >= 2227 && createLevelObject <= 2299) {
                  deleteIfLava(backData, gameInfo, column, row);
                  deleteIfSeaAnemone(backData, gameInfo, column, row);
                  deleteIfPurpleTeleport(backData, gameInfo, column, row);
                  addObject(backData, gameData, gameInfo, column, row, 263);
                  idx = findElementByCoordinates(column, row, gameInfo.userObjects);
                  if (idx < 0) {
                    continue;
                  }
                  const obj = gameInfo.userObjects[idx];
                  switch (createLevelObject) {
                    case 2227:
                      presetUserObject(obj, "stretcherbond1");
                      break;
                    case 2228:
                      presetUserObject(obj, "stretcherbond2");
                      break;
                    case 2229:
                      presetUserObject(obj, "flemishbond1");
                      break;
                    case 2230:
                      presetUserObject(obj, "flemishbond2");
                      break;
                    case 2231:
                      presetUserObject(obj, "englishbond");
                      break;
                    case 2232:
                      presetUserObject(obj, "headerbond");
                      break;
                    case 2233:
                      presetUserObject(obj, "longbricks1");
                      break;
                    case 2234:
                      presetUserObject(obj, "longbricks2");
                      break;
                    case 2235:
                      presetUserObject(obj, "monkbond1");
                      break;
                    case 2236:
                      presetUserObject(obj, "monkbond2");
                      break;
                    case 2237:
                      presetUserObject(obj, "blockbond1");
                      break;
                    case 2238:
                      presetUserObject(obj, "blockbond2");
                      break;
                    case 2239:
                      presetUserObject(obj, "stackbond");
                      break;
                    case 2240:
                      presetUserObject(obj, "verticalstackbond");
                      break;
                    case 2241:
                      presetUserObject(obj, "stretcherbondquarteroffset");
                      break;
                    case 2242:
                      presetUserObject(obj, "squaretile");
                      break;
                    case 2243:
                      presetUserObject(obj, "basketweave1");
                      break;
                    case 2244:
                      presetUserObject(obj, "basketweave2");
                      break;
                    case 2245:
                      presetUserObject(obj, "spanishbond");
                      break;
                    case 2252:
                      presetUserObject(obj, "stretcherbond3");
                      break;
                    case 2253:
                      presetUserObject(obj, "stretcherbond4");
                      break;
                    case 2254:
                      presetUserObject(obj, "naturalstones1");
                      break;
                    case 2246:
                      presetUserObject(obj, "meander1");
                      break;
                    case 2247:
                      presetUserObject(obj, "meander2");
                      break;
                    case 2248:
                      presetUserObject(obj, "meander3");
                      break;
                    case 2249:
                      presetUserObject(obj, "meander4");
                      break;
                    case 2250:
                      presetUserObject(obj, "meander5");
                      break;
                    case 2251:
                      presetUserObject(obj, "meander6");
                      break;
                    case 2255:
                      presetUserObject(obj, "spike1");
                      break;
                    case 2256:
                      presetUserObject(obj, "ghost1");
                      break;
                    case 2257:
                      presetUserObject(obj, "ghost2");
                      break;
                    case 2258:
                      presetUserObject(obj, "ghost3");
                      break;
                    case 2259:
                      presetUserObject(obj, "ghost4");
                      break;
                    case 2260:
                      presetUserObject(obj, "ghost5");
                      break;
                    case 2261:
                      presetUserObject(obj, "ghost6");
                      break;
                    case 2262:
                      presetUserObject(obj, "ghost7");
                      break;
                    case 2270:
                      presetUserObject(obj, "monster1");
                      break;
                    case 2271:
                      presetUserObject(obj, "monster2");
                      break;
                    case 2272:
                      presetUserObject(obj, "monster3");
                      break;
                    case 2273:
                      presetUserObject(obj, "monster4");
                      break;
                    case 2274:
                      presetUserObject(obj, "monster5");
                      break;
                    case 2275:
                      presetUserObject(obj, "monster6");
                      break;
                    case 2276:
                      presetUserObject(obj, "monster7");
                      break;
                    case 2277:
                      presetUserObject(obj, "monster8");
                      break;
                    case 2278:
                      presetUserObject(obj, "monster9");
                      break;
                    case 2279:
                      presetUserObject(obj, "monster10");
                      break;
                    case 2280:
                      presetUserObject(obj, "monster11");
                      break;
                    case 2281:
                      presetUserObject(obj, "monster12");
                      break;
                    case 2282:
                      presetUserObject(obj, "monster13");
                      break;
                    case 2283:
                      presetUserObject(obj, "monster14");
                      break;
                    case 2284:
                      presetUserObject(obj, "monster15");
                      break;
                    case 2285:
                      presetUserObject(obj, "monster16");
                      break;
                    case 2297:
                      presetUserObject(obj, "spike2");
                      break;
                    case 2298:
                      presetUserObject(obj, "spike3");
                      break;
                    case 2299:
                      presetUserObject(obj, "spike4");
                      break;
                    default:
                      break;
                  }
                }

              }

              if (createLevelMenu === menuToNumber("foregroundcolors")) {
                if ((createLevelObject >= 2052) && (createLevelObject <= 2081)) {
                  saveUndo("Change foreground color", "fgcolors", { colors: gameVars.fgcolor });
                  changeColor(gameVars.fgcolor, column, row, createLevelObject - 2052);
                }
                if (createLevelObject === 2083) {
                  saveUndo("Delete foreground color", "fgcolors", { colors: gameVars.fgcolor });
                  deleteColorAtPosition(gameVars.fgcolor, column, row);
                }
              }

              if (createLevelMenu === menuToNumber("backgroundcolors")) {
                if ((createLevelObject >= 2052) && (createLevelObject <= 2081)) {
                  saveUndo("Change background color", "bgcolors", { colors: gameVars.bgcolor });
                  changeColor(gameVars.bgcolor, column, row, createLevelObject - 2052);
                }
                if (createLevelObject === 2083) {
                  saveUndo("Delete background color", "bgcolors", { colors: gameVars.bgcolor });
                  deleteColorAtPosition(gameVars.bgcolor, column, row);
                }
              }

              if (createLevelMenu === menuToNumber("stones")) {
                if (createLevelObject === 2140) {
                  saveUndo("Ignore stone pattern by cell", "ignorepattern", { list: gameVars.ignorePattern });
                  changeIgnoreByCell(gameVars, column, row, true);
                }
                if (createLevelObject === 2141) {
                  saveUndo("Remove ignore stone pattern by cell", "ignorepattern", { list: gameVars.ignorePattern });
                  changeIgnoreByCell(gameVars, column, row, false);
                }
                if (createLevelObject === 2219) {
                  if (!oneSelected) {
                    break;
                  }
                  const objectNumber = getGameDataValue(gameData, column, row);
                  if (objectNumber !== 198) {
                    continue;
                  }
                  const idx = findElementByCoordinates(column, row, gameInfo.disappearingStones);
                  if (idx < 0) {
                    continue;
                  }
                  const obj = gameInfo.disappearingStones[idx];
                  newValue = await showInput("Disappearing stones", "Pattern", obj.pattern.join(", "));
                  if (newValue === null) {
                    newValue = "";
                    continue;
                  }
                  obj.pattern = newValue.trim().split(",").map(value => {
                    const number = tryParseInt(value.trim(), 1);
                    return number;
                  });
                }

              }
            } else if (createLevelObject > 0) {
              deleteIfLava(backData, gameInfo, column, row);
              deleteIfSeaAnemone(backData, gameInfo, column, row);
              deleteIfPurpleTeleport(backData, gameInfo, column, row);
              addObject(backData, gameData, gameInfo, column, row, createLevelObject);
            } else if (createLevelObject === -3) {
              // DELETE
              if (gameData[row][column] > 0) {
                removeObject(backData, gameData, gameInfo, column, row);
              } else {
                removeObject(backData, gameData, gameInfo, column, row, true);
              }
            }
            if (msg !== "") {
              showMessage("Info", msg);
            }
          }
        }
        updateGameCanvas();
        updateGreen();
      }
    } else {
      // PLAY

      if (!e.altKey && !e.shiftKey && !e.ctrlKey) {
        info = getInfoByCoordinates(backData, gameData, gameInfo, column, row, globalVars.uf);
        if (info !== "") {
          showMessage("Info", info);
        }
      }

      if (!e.altKey && e.shiftKey && e.ctrlKey) {
        info = "";
        switch (gameData[row][column]) {
          case 24:
            info = "No, this is not The Net! The π indicates that this level is made by Panagiotis.";
            break;
          default:
            break;
        }
        if (info !== "") {
          showMessage("Info", info);
        }
      }
      if (globalVars.uf && e.altKey && e.shiftKey && e.ctrlKey) {
        if (gameData[row][column] === 0) {
          gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 0;
          gameInfo.blueBall.x = column;
          gameInfo.blueBall.y = row;
          gameData[gameInfo.blueBall.y][gameInfo.blueBall.x] = 2;
          updateGameCanvas();
        }
      }
    }
  }

  async function handleCreateLevelCanvasClick(e) {

    function checkInt(value, min, max) {
      // true = ok
      if (!Number.isInteger(value) || value < min || value > max) {
        showMessage("Error", `Integer number expected in the range from ${min} to ${max}`);
        return false;
      }
      return true;
    }

    function handleCancel() {
      if (!ok) {
        createLevelObject = -1;
      }
    }

    if (!globalVars.createLevel || !gameDataMenu || (gameDataMenu.length < 1)) {
      return false;
    }

    const rows = gameDataMenu.length;
    const columns = gameDataMenu[0].length;

    let size1 = createLevelCanvas.current.width / columns;
    let size2 = createLevelCanvas.current.height / rows;

    if (size2 < size1) {
      size1 = size2;
    }
    size1 = Math.trunc(size1);
    let gameWidth = columns * size1;
    let gameHeight = rows * size1;
    let leftMargin = Math.trunc((createLevelCanvas.current.width - gameWidth) / 2);
    let topMargin = Math.trunc(createLevelCanvas.current.height - gameHeight);

    let rect = createLevelCanvas.current.getBoundingClientRect();
    let x = e.clientX - rect.left - leftMargin;
    let y = e.clientY - rect.top - topMargin;

    let column = Math.floor(x / size1);
    let row = Math.floor(y / size1);

    let confirm = null;
    let direction = "";
    let newValue = "";
    let ok = false;

    if (column >= 0 && column < columns && row >= 0 && row < rows) {
      if (!e.altKey && !e.shiftKey && !e.ctrlKey) {
        if (row === 0) {
          fillMenu(column + 1);
          updateCreateLevelCanvas();
        }
        createLevelObject = gameDataMenu[row][column];

        if (createLevelObject === 2222) {
          // Toggle Edit mode
          globalVars.createLevelEditMode = !globalVars.createLevelEditMode;
          updateCreateLevelCanvas();
          createLevelObject = -1;
          return;
        }

        if (createLevelMenu === menuToNumber("delete")) {
          switch (createLevelObject) {
            case 2050:
              confirm = await showConfirm("Question", "Delete all foreground color settings?");
              if (confirm === "YES") {
                saveUndo("Delete all foreground color settings", "fgcolors", { colors: gameVars.fgcolor });
                gameVars.fgcolor.length = 0;
                gameVars.fgcolor = [];
                updateGameCanvas();
              }
              break;
            case 2051:
              confirm = await showConfirm("Question", "Delete all background color settings?");
              if (confirm === "YES") {
                saveUndo("Delete all background color settings", "bgcolors", { colors: gameVars.bgcolor });
                gameVars.bgcolor.length = 0;
                gameVars.bgcolor = [];
                updateGameCanvas();
              }
              break;
            case 2140:
              confirm = await showConfirm("Question", "Clear ignore stone pattern list?");
              if (confirm === "YES") {
                saveUndo("Clear ignore stone pattern list", "ignorepattern", { list: gameVars.ignorePattern });
                gameVars.ignorePattern.length = 0;
                gameVars.ignorePattern = [];
                updateGameCanvas();
              }
              createLevelObject = -1;
              break;
            default:
              break;
          }
        }

        if ((createLevelMenu === menuToNumber("select")) && (createLevelSelectedCell !== null)) {
          direction = "";
          switch (createLevelObject) {
            case 2040:
              direction = "left";
              break;
            case 2041:
              direction = "right";
              break;
            case 2042:
              direction = "up";
              break;
            case 2043:
              direction = "down";
              break;
            default:
              break;
          }
          if (direction !== "") {
            moveSelectedObject(createLevelSelectedCell, direction, null, true);
          }
        }

        if (createLevelMenu === menuToNumber("info")) {
          switch (createLevelObject) {
            case 2097:
              if (row > 0) {
                createLevelRaster = !createLevelRaster;
                updateGameCanvas();
              }
              break;
            case 2134:
              if (row > 0) {
                globalVars.createLevelZoom++;
                if (globalVars.createLevelZoom > 2) {
                  globalVars.createLevelZoom = 0;
                }
                updateGameCanvas();
              }
              break;
            case 2135:
            case 2136:
            case 2137:
            case 2138:
              if (globalVars.createLevelZoom > 0) {
                const displayRows = Math.ceil(gameData.length / Math.pow(2, globalVars.createLevelZoom));
                const displayColumns = Math.ceil(gameData[0].length / Math.pow(2, globalVars.createLevelZoom));
                switch (createLevelObject) {
                  case 2135:
                    gameVars.scroll.x -= Math.ceil(displayColumns / 2);
                    break;
                  case 2136:
                    gameVars.scroll.y -= Math.ceil(displayRows / 2);
                    break;
                  case 2137:
                    gameVars.scroll.y += Math.ceil(displayRows / 2);
                    break;
                  case 2138:
                    gameVars.scroll.x += Math.ceil(displayColumns / 2);
                    break;
                  default:
                    break;
                }
                fixScroll(gameData, gameVars, displayColumns, displayRows);
                updateGameCanvas();
              }
              break;
            default:
              break;
          }
        }

        switch (createLevelObject) {
          case 2208:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("Select object", "Movable by player:", ["yes", "no"], createLevelMovable ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelMovable = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2302:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Combustible:", ["yes", "no"], createLevelCombustible ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelCombustible = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2304:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Can fall:", ["yes", "no"], createLevelCanFall ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelCanFall = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2307:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Can jump high:", ["yes", "no"], createLevelCanJumpHigh ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelCanJumpHigh = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2312:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Die by electricity:", ["yes", "no"], createLevelElecDie ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelElecDie = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2313:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Movable by force:", ["yes", "no"], createLevelMovableByForce ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelMovableByForce = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2314:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Die by spike:", ["yes", "no"], createLevelSpikeDie ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelSpikeDie = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2315:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Die by water:", ["yes", "no"], createLevelWaterDie ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelWaterDie = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          case 2316:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("User objects", "Can swim:", ["yes", "no"], createLevelCanSwim ? 0 : 1);
              if (newValue !== null) {
                if (newValue === "yes" || newValue === "no") {
                  ok = true;
                  createLevelCanSwim = (newValue === "yes");
                }
              }
            }
            handleCancel();
            break;
          default:
            break;
        }

        if (createLevelMenu === menuToNumber("stones")) {
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Disappearing stones", "Mode:", ["group", "pattern", "timed"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("pistons")) {
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Pistons", "Mode:", ["toggle", "momentary", "repeat fast", "repeat slow", "blue ball", "white ball", "light blue ball", "yellow ball", "red ball", "purple ball", "orange ball", "pink ball", "brown ball"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("pushers")) {
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Pushers", "Mode:", ["one step", "continue"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("elevators")) {
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Movers", "Mode:", ["all", "blue ball", "brown ball", "direction changer", "gray ball", "light blue ball",
                  "orange ball", "pink ball", "purple ball", "red ball", "white ball", "yellow ball"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("conveyorbelts")) {
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Conveyor belts", "Mode:", ["no trigger", "none/right/left", "right/left", "none/right", "none/left", "none", "right", "left"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, "/");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("detectors")) {
          if ([2205, 2206, 2210].includes(createLevelObject)) {
            createLevelEdit = globalVars.createLevelEditMode;
            if (createLevelEdit) {
              return;
            }
          }
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Detectors", "Mode:", ["all", "blue ball", "white ball", "light blue ball", "yellow ball", "red ball", "purple ball", "orange ball", "pink ball", "brown ball", "event"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2203:
              ok = false;
              if (row > 0) {
                newValue = await showInput("Detectors", "Message", "");
                if (newValue !== null) {
                  createLevelMessage = newValue.trim();
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2204:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Detectors", "Target:", ["bombs", "command", "gravity down", "gravity up", "group", "rotate group left", "rotate group right", "setting", "yellow pushers"], 0);
                if (newValue !== null) {
                  createLevelTarget = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2205:
              ok = false;
              if (row > 0) {
                newValue = await showInput("Detectors", "Condition", createLevelCondition);
                if (newValue !== null) {
                  createLevelCondition = newValue.trim();
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2206:
              ok = false;
              if (row > 0) {
                newValue = await showInput("Detectors", "Command", createLevelCommand);
                if (newValue !== null) {
                  createLevelCommand = newValue.trim();
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2207:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Detectors", "Trigger only one time:", ["yes", "no"], 0);
                if (newValue !== null) {
                  if (newValue === "yes" || newValue === "no") {
                    ok = true;
                    createLevelOneTime = (newValue === "yes");
                  }
                }
              }
              handleCancel();
              break;
            case 2209:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Detectors", "Sequence:", ["yes", "no"], 0);
                if (newValue !== null) {
                  if (newValue === "yes" || newValue === "no") {
                    ok = true;
                    createLevelSequence = (newValue === "yes");
                  }
                }
              }
              handleCancel();
              break;
            case 2210:
              ok = false;
              if (row > 0) {
                newValue = await showInput("Detectors", "Event", createLevelEvent);
                if (newValue !== null) {
                  createLevelEvent = newValue.trim();
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2211:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Detectors", "Execute command only once per coordinate list:", ["yes", "no"], 0);
                if (newValue !== null) {
                  if (newValue === "yes" || newValue === "no") {
                    ok = true;
                    createLevelOneCommand = (newValue === "yes");
                  }
                }
              }
              handleCancel();
              break;
            case 2215:
              ok = false;
              if (row > 0) {
                if (createLevelRange < 1 || createLevelRange > detectorMaxRange) {
                  createLevelRange = 1;
                }
                newValue = await showInput("Detectors", "Range", createLevelRange.toString());
                if (newValue !== null) {
                  createLevelRange = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelRange, 1, detectorMaxRange);
                }
              }
              handleCancel();
              break;
            case 2221:
              ok = false;
              if (row > 0) {
                if (createLevelGroup2 < 0 || createLevelGroup2 > 32) {
                  createLevelGroup2 = 0;
                }
                newValue = await showInput("Detectors", "Group 2", createLevelGroup2.toString());
                if (newValue !== null) {
                  createLevelGroup2 = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelGroup2, 0, 32);
                }
              }
              handleCancel();
              break;
            case 2223:
              ok = false;
              if (row > 0) {
                if (createLevelRandomChance < 0 || createLevelRandomChance > 100) {
                  createLevelRandomChance = 0;
                }
                newValue = await showInput("Detectors", "Random chance", createLevelRandomChance.toString());
                if (newValue !== null) {
                  createLevelRandomChance = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelRandomChance, 0, 100);
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("misc")) {
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Flamethrowers", "Mode:", ["group", "delay", "on", "repeat"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2215:
              ok = false;
              if (row > 0) {
                if (createLevelRange < 1 || createLevelRange > flamethrowerMaxRange) {
                  createLevelRange = 3;
                }
                newValue = await showInput("Flamethrowers", "Range", createLevelRange.toString());
                if (newValue !== null) {
                  createLevelRange = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelRange, 1, flamethrowerMaxRange);
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("doors")) {
          switch (createLevelObject) {
            case 2214:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Keys / Locked doors", "Color:", ["default", "blue", "green", "pink", "purple", "red", "white", "yellow"], 0);
                if (newValue !== null) {
                  createLevelColor = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("musicboxes")) {
          switch (createLevelObject) {
            case 2212:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Music boxes", "Repeat song:", ["yes", "no"], createLevelRepeat ? 0 : 1);
                if (newValue !== null) {
                  if (newValue === "yes" || newValue === "no") {
                    ok = true;
                    createLevelRepeat = (newValue === "yes");
                  }
                }
              }
              handleCancel();
              break;
            case 2132:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Music boxes", "Instrument:", instruments(), 0);
                if (newValue !== null) {
                  createLevelInstrument = newValue;
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("Music boxes", "Mode:", ["note", "song", "song start", "near", "keyboard", "door", "chord 1", "chord 2", "chord 3", "chord 4", "interval 1", "interval 2", "first count"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2131:
              ok = false;
              if (row > 0) {
                if (createLevelTranspose < -24 || createLevelTranspose > 24) {
                  createLevelTranspose = 0;
                }
                newValue = await showInput("Music boxes", "Transpose semitones (-24..24):", createLevelTranspose.toString());
                if (newValue !== null) {
                  createLevelTranspose = tryParseInt(newValue, 100);
                  ok = checkInt(createLevelTranspose, -24, 24);
                }
              }
              handleCancel();
              break;
            case 2217:
              ok = false;
              if (row > 0) {
                if (createLevelStepsPerMeasure < 1 || createLevelStepsPerMeasure > 1000) {
                  createLevelStepsPerMeasure = 8;
                }
                newValue = await showInput("Music boxes", "Steps per measure:", createLevelStepsPerMeasure.toString());
                if (newValue !== null) {
                  createLevelStepsPerMeasure = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelStepsPerMeasure, 0, 1000);
                }
              }
              handleCancel();
              break;
            case 2218:
              ok = false;
              if (row > 0) {
                if (createLevelVolume < 0 || createLevelVolume > 100) {
                  createLevelVolume = 90;
                }
                newValue = await showInput("Music boxes", "Volume:", createLevelVolume.toString());
                if (newValue !== null) {
                  createLevelVolume = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelVolume, 0, 100);
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("answerballs")) {
          if ([2142, 2143].includes(createLevelObject)) {
            createLevelEdit = globalVars.createLevelEditMode;
            if (createLevelEdit) {
              return;
            }
          }
          ok = false;
          switch (createLevelObject) {
            case 2092:
              if (row > 0) {
                newValue = await showSelect("Answer balls", "Mode:", ["answer ball", "scale"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2142:
              if (row > 0) {
                newValue = await showInput("Question", "Question", "");
                if ((newValue !== null) && (newValue.trim() !== "")) {
                  createLevelQuestion = newValue.trim();
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2143:
              if (row > 0) {
                newValue = await showInput("Answer", "Answer", "");
                if ((newValue !== null) && (newValue.trim() !== "")) {
                  createLevelAnswer = newValue.trim();
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2201:
              if (row > 0) {
                newValue = await showSelect("Question stones", "Text alignment:", [
                  "center", "left", "middle", "right"
                ], 0);
                if (newValue !== null) {
                  createLevelQuestionStyle = newValue;
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        if (createLevelMenu === menuToNumber("userobjects")) {
          if ([2224, 2225, 2226, 2305].includes(createLevelObject)) {
            createLevelEdit = globalVars.createLevelEditMode;
            if (createLevelEdit) {
              return;
            }
          }
          switch (createLevelObject) {
            case 2092:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("User objects", "Mode:", ["static", "move to player", "move to target"], 0);
                if (newValue !== null) {
                  createLevelMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2215:
              ok = false;
              if (row > 0) {
                if (createLevelRange < 1 || createLevelRange > userObjectMaxRange) {
                  createLevelRange = 1;
                }
                newValue = await showInput("User objects", "Range", createLevelRange.toString());
                if (newValue !== null) {
                  createLevelRange = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelRange, 1, userObjectMaxRange);
                }
              }
              handleCancel();
              break;
            case 2224:
              ok = false;
              if (row > 0) {
                const parameters = await getFourParameters([50, 50, 50, 50]);
                if (parameters !== null) {
                  setArray(createLevelParameters, parameters);
                  ok = true;
                }
              }
              handleCancel();
              break;
            case 2225:
            case 2226:
            case 2305: {
              const idx = [2225, 2226, 2305].indexOf(createLevelObject);
              ok = false;
              if (row > 0) {
                newValue = await showInput("User objects", `Color ${idx + 1}`, createLevelColors[idx]);
                if (newValue !== null) {
                  newValue = newValue.trim();
                  if (checkColor(newValue)) {
                    createLevelColors[idx] = newValue;
                    ok = true;
                  }
                }
              }
              handleCancel();
              break;
            }
            case 2300:
              ok = false;
              if (row > 0) {
                if (createLevelId < 0 || createLevelId > 1000) {
                  createLevelId = 0;
                }
                newValue = await showInput("User objects", "id", createLevelId.toString());
                if (newValue !== null) {
                  createLevelId = tryParseInt(newValue, -1);
                  ok = checkInt(createLevelId, 0, 1000);
                }
              }
              handleCancel();
              break;
            case 2301:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("User objects", "Delete if near to same ID:", ["yes", "no"], createLevelDelIfNearSameId ? 0 : 1);
                if (newValue !== null) {
                  if (newValue === "yes" || newValue === "no") {
                    ok = true;
                    createLevelDelIfNearSameId = (newValue === "yes");
                  }
                }
              }
              handleCancel();
              break;
            case 2303:
              ok = false;
              if (row > 0) {
                newValue = await showSelect("User objects", "Game over mode:", ["none", "force on active side", "force too long on active side", "near active side", "too long near active side"], 0);
                if (newValue !== null) {
                  createLevelGameOverMode = removeChar(newValue, " ");
                  ok = true;
                }
              }
              handleCancel();
              break;
            default:
              break;
          }
        }

        switch (createLevelObject) {
          case 0:
            createLevelObject = backDataMenu[row][column];
            break;
          case 2084:
            if (row === 0) {
              // Select
              createLevelObject = -2;
            }
            break;
          case 2083:
            if (row === 0) {
              // Delete
              createLevelObject = -3;
            }
            break;
          case 2098:
            // Position
            createLevelObject = -4;
            break;
          case 2099:
            // Info
            createLevelObject = -5;
            break;
          case 2100:
            // Previous
            if (row === 0) {
              globalVars.createLevelMenuPage--;
              if (globalVars.createLevelMenuPage < 1) {
                globalVars.createLevelMenuPage = createLevelMenuPages;
              }
              fillMenu(1);
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if (createLevelMenu === menuToNumber("userobjects")) {
              if (row === 1) {
                globalVars.createLevelUserObjectPageA--;
                if (globalVars.createLevelUserObjectPageA < 1) {
                  globalVars.createLevelUserObjectPageA = createLevelUserObjectPagesA;
                }
              }
              if (row === 2) {
                globalVars.createLevelUserObjectPageB--;
                if (globalVars.createLevelUserObjectPageB < 1) {
                  globalVars.createLevelUserObjectPageB = createLevelUserObjectPagesB;
                }
              }
              fillMenu(menuToNumber("userobjects"));
              updateCreateLevelCanvas();
              createLevelObject = -1;
            }
            break;
          case 2101:
            // Next
            if (row === 0) {
              globalVars.createLevelMenuPage++;
              if (globalVars.createLevelMenuPage > createLevelMenuPages) {
                globalVars.createLevelMenuPage = 1;
              }
              fillMenu(1);
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if ((createLevelMenu === menuToNumber("backgroundcolors")) || (createLevelMenu === menuToNumber("foregroundcolors"))) {
              globalVars.createLevelColorPage++;
              if (globalVars.createLevelColorPage > createLevelColorPages) {
                globalVars.createLevelColorPage = 1;
              }
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if (createLevelMenu === menuToNumber("stones")) {
              globalVars.createLevelStonesPage++;
              if (globalVars.createLevelStonesPage > createLevelStonesPages) {
                globalVars.createLevelStonesPage = 1;
              }
              fillMenu(menuToNumber("stones"));
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if (createLevelMenu === menuToNumber("balls")) {
              globalVars.createLevelBallsPage++;
              if (globalVars.createLevelBallsPage > createLevelBallsPages) {
                globalVars.createLevelBallsPage = 1;
              }
              fillMenu(menuToNumber("balls"));
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if (createLevelMenu === menuToNumber("detectors")) {
              globalVars.createLevelDetectorPage++;
              if (globalVars.createLevelDetectorPage > createLevelDetectorPages) {
                globalVars.createLevelDetectorPage = 1;
              }
              fillMenu(menuToNumber("detectors"));
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if (createLevelMenu === menuToNumber("water")) {
              globalVars.createLevelWaterPage++;
              if (globalVars.createLevelWaterPage > createLevelWaterPages) {
                globalVars.createLevelWaterPage = 1;
              }
              fillMenu(menuToNumber("water"));
              updateCreateLevelCanvas();
              createLevelObject = -1;
            } else if (createLevelMenu === menuToNumber("userobjects")) {
              if (row === 1) {
                globalVars.createLevelUserObjectPageA++;
                if (globalVars.createLevelUserObjectPageA > createLevelUserObjectPagesA) {
                  globalVars.createLevelUserObjectPageA = 1;
                }
              }
              if (row === 2) {
                globalVars.createLevelUserObjectPageB++;
                if (globalVars.createLevelUserObjectPageB > createLevelUserObjectPagesB) {
                  globalVars.createLevelUserObjectPageB = 1;
                }
              }
              fillMenu(menuToNumber("userobjects"));
              updateCreateLevelCanvas();
              createLevelObject = -1;
            }
            break;
          case 2133:
            ok = false;
            if (row > 0) {
              newValue = null;
              if (createLevelMenu === menuToNumber("elevators")) {
                newValue = await showSelect("Movers / Elevators", "Direction:", ["left", "right", "up", "down", "up left", "up right", "down left", "down right"], 0);
              }
              if (createLevelMenu === menuToNumber("conveyorbelts")) {
                newValue = await showSelect("Conveyor belts", "Direction:", ["left", "right", "none"], 0);
              }
              if (createLevelMenu === menuToNumber("musicboxes")) {
                newValue = await showSelect("Music boxes", "Direction:", ["left", "right", "up", "down"], 0);
              }
              if (createLevelMenu === menuToNumber("pushers")) {
                newValue = await showSelect("Pushers", "Direction:", ["left", "right", "up", "down"], 0);
              }
              if (createLevelMenu === menuToNumber("misc")) {
                newValue = await showSelect("Flamethrowers", "Direction:", ["left", "right", "up", "down"], 0);
              }
              if (createLevelMenu === menuToNumber("balls")) {
                newValue = await showSelect("Changers", "Direction:", ["horizontal", "vertical"], 0);
              }
              if (createLevelMenu === menuToNumber("userobjects")) {
                newValue = await showSelect("User objects", "Direction:", ["left", "right", "up", "down"], 2);
              }
              if (newValue !== null) {
                createLevelDirection = removeChar(newValue, " ");
                ok = true;
              }
            }
            handleCancel();
            break;
          case 2220:
            // Previous stone pattern
            if (gameVars.stonePattern > 0) {
              gameVars.stonePattern--;
            } else {
              gameVars.stonePattern = maxStonePatterns;
            }
            updateGameCanvas();
            break;
          case 2139:
            // Next stone pattern
            if (gameVars.stonePattern < maxStonePatterns) {
              gameVars.stonePattern++;
            } else {
              gameVars.stonePattern = 0;
            }
            updateGameCanvas();
            break;
          case 2144:
            ok = false;
            if (row > 0) {
              newValue = await showSelect("Active sides", "Sides:", ["none", "top", "bottom", "left", "right", "top and bottom",
                "left and right", "top, bottom, left and right", "left and top", "top and right", "left and bottom",
                "bottom and right"], 1);

              if (createLevelSides !== null) {
                createLevelSides.length = 0;
                createLevelSides = null;
              }

              if (newValue !== null) {
                ok = true;
                switch (newValue) {
                  case "none":
                    createLevelSides = [];
                    break;
                  case "top":
                    createLevelSides = ["top"];
                    break;
                  case "bottom":
                    createLevelSides = ["bottom"];
                    break;
                  case "left":
                    createLevelSides = ["left"];
                    break;
                  case "right":
                    createLevelSides = ["right"];
                    break;
                  case "top and bottom":
                    createLevelSides = ["top", "bottom"];
                    break;
                  case "left and right":
                    createLevelSides = ["left", "right"];
                    break;
                  case "top, bottom, left and right":
                    createLevelSides = ["top", "bottom", "left", "right"];
                    break;
                  case "left and top":
                    createLevelSides = ["left", "top"];
                    break;
                  case "top and right":
                    createLevelSides = ["top", "right"];
                    break;
                  case "left and bottom":
                    createLevelSides = ["left", "bottom"];
                    break;
                  case "bottom and right":
                    createLevelSides = ["bottom", "right"];
                    break;
                  default:
                    ok = false;
                    break;
                }
              }
            }
            handleCancel();
            break;
          case 2145:
            ok = false;
            if (row > 0) {
              if (createLevelTicks < 0 || createLevelTicks > 100000) {
                createLevelTicks = 3;
              }
              newValue = await showInput("Ticks", "Enter the number of game ticks.", createLevelTicks.toString());
              if (newValue !== null) {
                createLevelTicks = tryParseInt(newValue, -1);
                ok = checkInt(createLevelTicks, 0, 100000);
              }
            }
            handleCancel();
            break;
          case 2148:
            ok = false;
            if (row > 0) {
              newValue = null;
              if (createLevelMenu === menuToNumber("balls")) {
                newValue = await showSelect2(
                  "Changers",
                  "Color 1:",
                  changerColors,
                  7,
                  "Color 2:",
                  changerColors,
                  2
                );
              }
              if (newValue !== null) {
                if (newValue[0] !== newValue[1]) {
                  createLevelChangerColors = newValue.join(",");
                  ok = true;
                } else {
                  showMessage("Error", "The colors can not be the same.");
                }
              }
            }
            handleCancel();
            break;
          case 2200:
            if (row > 0) {
              newValue = null;
              if (createLevelMenu === menuToNumber("water")) {
                newValue = await showSelect("Water", "Color:", [
                  "ocean blue", "sea blue", "open water", "coastal water", "abyss blue", "deep ocean", "navy sea", "dark blue water",
                  "midnight water", "cold river", "lake water", "calm river", "tropical sea", "dark swamp", "algae water",
                  "deep reef shallow", "deep coral zone", "near abyss reef", "dark reef water",
                ], 0);
              }
              if (newValue !== null) {
                switch (newValue) {
                  case "ocean blue":
                    gameVars.colorWater = "#004C99";
                    break;
                  case "sea blue":
                    gameVars.colorWater = "#0059B3";
                    break;
                  case "open water":
                    gameVars.colorWater = "#0077B6";
                    break;
                  case "coastal water":
                    gameVars.colorWater = "#0099CC";
                    break;
                  case "abyss blue":
                    gameVars.colorWater = "#00005A";
                    break;
                  case "deep ocean":
                    gameVars.colorWater = "#001A66";
                    break;
                  case "navy sea":
                    gameVars.colorWater = "#002B80";
                    break;
                  case "dark blue water":
                    gameVars.colorWater = "#003366";
                    break;
                  case "midnight water":
                    gameVars.colorWater = "#003F7F";
                    break;
                  case "cold river":
                    gameVars.colorWater = "#1F4E5F";
                    break;
                  case "lake water":
                    gameVars.colorWater = "#2E6F7E";
                    break;
                  case "calm river":
                    gameVars.colorWater = "#5FB3B3 ";
                    break;
                  case "tropical sea":
                    gameVars.colorWater = "#00E0B8";
                    break;
                  case "dark swamp":
                    gameVars.colorWater = "#2F4F4F";
                    break;
                  case "algae water":
                    gameVars.colorWater = "#5F7F6F";
                    break;
                  case "deep reef shallow":
                    gameVars.colorWater = "#006D6F";
                    break;
                  case "deep coral zone":
                    gameVars.colorWater = "#003A4A";
                    break;
                  case "near abyss reef":
                    gameVars.colorWater = "#002233";
                    break;
                  case "dark reef water":
                    gameVars.colorWater = "#001B2B";
                    break;
                  default:
                    break;
                }
              }
              updateGameCanvas();
            }
            createLevelObject = -1;
            break;
          default:
            break;
        }
      }
    }
  }

  function moveSelectedObject(cell, mode, position, addUndo) {
    let xNew = -1;
    let yNew = -1;

    if (cell !== null) {
      xNew = cell.x;
      yNew = cell.y;
      switch (mode) {
        case "left":
          xNew--;
          break;
        case "right":
          xNew++;
          break;
        case "up":
          yNew--;
          break;
        case "down":
          yNew++;
          break;
        case "position":
          if (position !== null) {
            xNew = position.x;
            yNew = position.y;
          }
          break;
        default:
          break;
      }
      if (xNew >= 0 && xNew < gameData[0].length && yNew >= 0 && yNew < gameData.length) {
        if ((gameData[yNew][xNew] === 0) && (backData[yNew][xNew] === 0)) {
          if (addUndo) {
            saveUndo("Move object", "move", { x1: xNew, y1: yNew, x2: cell.x, y2: cell.y });
          }
          gameData[yNew][xNew] = gameData[cell.y][cell.x];
          backData[yNew][xNew] = backData[cell.y][cell.x];
          gameData[cell.y][cell.x] = 0;
          backData[cell.y][cell.x] = 0;
          moveColor(gameVars.bgcolor, cell.x, cell.y, xNew, yNew);
          moveColor(gameVars.fgcolor, cell.x, cell.y, xNew, yNew);
          moveIgnore(gameVars, cell.x, cell.y, xNew, yNew);
          moveObjects(gameInfo, "moveCell", cell.x, cell.y, xNew, yNew);
          cell.x = xNew;
          cell.y = yNew;
          updateGameCanvas();
        }
      }
      createLevelObject = 0;
    }
  }

  return (
    <div className="no-background">
      <div className="page">
        <main>
          <div className="balPanel">
            <Link className="menuButton" to="/">Back</Link>
            <div className="menu">
              <button className="menuButton">Level</button>
              <div className="menu-content">
                <div>
                  <input
                    type="checkbox"
                    id="createLevel"
                    ref={cbCreateLevel}
                    name="createLevel"
                    value="createLevel"
                    onChange={handleCreateLevel}
                  />
                  <label htmlFor="createLevel">Create level</label>
                </div>
                <div ref={newLevel} onClick={() => { clickNewLevel() }}>
                  <label>New level</label>
                </div>
                <div ref={insertColumn} onClick={() => { clickInsertColumn() }}>
                  <label>Insert column</label>
                </div>
                <div ref={addColumns} onClick={() => { clickAddColumns() }}>
                  <label>Add columns</label>
                </div>
                <div ref={insertRow} onClick={() => { clickInsertRow() }}>
                  <label>Insert row</label>
                </div>
                <div ref={addRows} onClick={() => { clickAddRows() }}>
                  <label>Add rows</label>
                </div>
                <div ref={deleteColumn} onClick={() => { clickDeleteColumn() }}>
                  <label>Delete column</label>
                </div>
                <div ref={deleteRow} onClick={() => { clickDeleteRow() }}>
                  <label>Delete row</label>
                </div>
                <div ref={levelSetting} onClick={() => { clickLevelSetting() }}>
                  <label>Level setting</label>
                </div>
                <div ref={undo} onClick={() => { clickUndo() }}>
                  <label>Undo</label>
                </div>
                <div ref={redo} onClick={() => { clickRedo() }}>
                  <label>Redo</label>
                </div>

                <div ref={overview} onClick={() => { navigate("/overview") }}>
                  <label>Overview</label>
                </div>
                <div ref={loadLevel} onClick={() => { clickLoadLevel() }}>
                  <label>Load level</label>
                </div>
                <div ref={loadRandom} onClick={randomLevel}>
                  <label>Random level</label>
                </div>
                <div onClick={clickSaveToMemory}>
                  <label>Save to memory</label>
                </div>
                <div onClick={() => { clickLoadFromMemory() }}>
                  <label>Load from memory</label>
                </div>
                <div onClick={clickExportLevel}>
                  <label>Export level</label>
                </div>
                <div onClick={clickImportLevel}>
                  <label>Import level</label>
                </div>
                <div ref={exportProgressRef} onClick={clickExportProgress}>
                  <label>Export progress</label>
                </div>
                <div ref={importProgressRef} onClick={clickImportProgress}>
                  <label>Import progress</label>
                </div>
              </div>
            </div>
            <button ref={tryAgainButton} className="menuButton" onClick={tryAgain}>
              Try again
            </button>
            <button className="menuButton" onClick={clickCode}>
              Code
            </button>
            <div className="balPanelText">
              Green: <span className="balPanelTextSpan">{green}</span>
            </div>
            <button className="menuButton" onClick={() => { hint(gameVars) }}>
              ?
            </button>

            <div className="menu">
              <button className="menuButton">Settings</button>
              <div className="menu-content">
                <div>
                  <label className="rightmargin" htmlFor="sound">Sound volume</label>
                  <select name="sound" id="sound" ref={cbSound} onChange={handleChangeSettings}>
                    <option value="0">0</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                    <option value="40">40</option>
                    <option value="50">50</option>
                    <option value="60">60</option>
                    <option value="70">70</option>
                    <option value="80">80</option>
                    <option value="90">90</option>
                    <option value="100">100</option>
                  </select>
                </div>
                <div>
                  <label className="rightmargin" htmlFor="music">Music volume</label>
                  <select name="music" id="music" ref={cbMusic} onChange={handleChangeSettings}>
                    <option value="0">0</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                    <option value="40">40</option>
                    <option value="50">50</option>
                    <option value="60">60</option>
                    <option value="70">70</option>
                    <option value="80">80</option>
                    <option value="90">90</option>
                    <option value="100">100</option>
                  </select>
                </div>
                <div>
                  <input
                    type="checkbox"
                    id="usebrowseraudiovalues"
                    ref={cbUseBrowserAudioValues}
                    name="usebrowseraudiovalues"
                    value="usebrowseraudiovalues"
                    onChange={handleChangeSettings}
                  />
                  <label htmlFor="usebrowseraudiovalues">Use browser&apos;s audio values</label>
                </div>
                <div>
                  <input
                    type="checkbox"
                    id="questions"
                    ref={cbQuestions}
                    name="questions"
                    value="questions"
                    onChange={handleChangeSettings}
                  />
                  <label htmlFor="questions">Less questions</label>
                </div>
                <div>
                  <input
                    type="checkbox"
                    id="arrowButtons"
                    ref={cbArrowButtons}
                    name="arrowButtons"
                    value="arrowButtons"
                    onChange={handleChangeSettings}
                  />
                  <label htmlFor="arrowButtons">Arrow buttons</label>
                </div>
              </div>
            </div>
          </div>
          <div id="progress">{progressText}</div>
          <div className="canvasAndButtons">
            <canvas
              className="gameCanvas"
              ref={gameCanvas}
              onClick={handleGameCanvasClick}
            />
            <canvas
              className="createLevelCanvas"
              ref={createLevelCanvas}
              onClick={handleCreateLevelCanvasClick}
            />
            <div className="gameButtons">
              <div ref={elementGameButtons}>
                <button ref={arrowButtonDownLeft} className="gameButton" onClick={buttonDownLeft}>
                  <img src={arrowDownLeft} alt="Arrow Down Left button" />
                </button>
                <button ref={arrowButtonUpLeft} className="gameButton" onClick={buttonUpLeft}>
                  <img src={arrowUpLeft} alt="Arrow Up Left button" />
                </button>
                <button className="gameButton" onClick={buttonLeft}>
                  <img src={arrowLeft} alt="Arrow Left button" />
                </button>
                <button className="gameButton" onClick={buttonUp}>
                  <img src={arrowUp} alt="Arrow Up button" />
                </button>
                <button className="gameButton" onClick={buttonDown}>
                  <img src={arrowDown} alt="Arrow Down button" />
                </button>
                <button className="gameButton" onClick={buttonRight}>
                  <img src={arrowRight} alt="Arrow Right button" />
                </button>
                <button ref={arrowButtonUpRight} className="gameButton" onClick={buttonUpRight}>
                  <img src={arrowUpRight} alt="Arrow Up Right button" />
                </button>
                <button ref={arrowButtonDownRight} className="gameButton" onClick={buttonDownRight}>
                  <img src={arrowDownRight} alt="Arrow Down Right button" />
                </button>
                <button ref={actionButtonRef} className="gameButton" onClick={buttonAction}>
                  <img src={actionButton} alt="Action button" />
                </button>
                <button className="gameButton" onClick={buttonSelect}>
                  <img src={selectButton} alt="Select button" />
                </button>
              </div>
            </div>
          </div>
          <div style={{ display: "none" }}>
            <img ref={elementMusicNote} src={imgMusicNote} />
            <img ref={elementRedFishLeft} src={imgRedFishLeft} />
            <img ref={elementRedFishRight} src={imgRedFishRight} />
            <img ref={elementFreezeGun} src={imgFreezeGun} />
            <img ref={elementPattern} src={imgPattern} />
            <img ref={elementSlowDownYellow} src={imgSlowDownYellow} />
          </div>
        </main>
      </div>

    </div>
  );

}

export default BalPage;
