import React, { useEffect, useRef, useState } from "react";
import * as Blockly from "blockly/core";
import "blockly/blocks";
import * as Es from "blockly/msg/es";
import "../index.css";
import { defineCustomBlocks } from "../blockly/Blocks";
import { injectBlockly } from "../blockly/Config";
import { runGameCode } from "../utils/gameLogic";

Blockly.setLocale(Es);

const INITIAL_POS = { x: 75, y: 75 };
const GOAL_POS = { x: 275, y: 325 };

const Game = () => {
  const blocklyDiv = useRef(null);
  const workspace = useRef(null);
  const [position, setPosition] = useState(INITIAL_POS);
  const [mountainPos, setMountainPos] = useState({ x: 175, y: 225 });
  const [status, setStatus] = useState("⚠️ ¡A programar!");

  const generateRandomMountain = () => {
    const gridCoords = [125, 175, 225, 275];
    const x = gridCoords[Math.floor(Math.random() * gridCoords.length)];
    const y = gridCoords[Math.floor(Math.random() * gridCoords.length)];

    if (
      (x === INITIAL_POS.x && y === INITIAL_POS.y) ||
      (x === GOAL_POS.x && y === GOAL_POS.y)
    ) {
      return generateRandomMountain();
    }
    return { x, y };
  };

  useEffect(() => {
    defineCustomBlocks();
    if (blocklyDiv.current && !workspace.current) {
      workspace.current = injectBlockly(blocklyDiv.current);
      const resizeObserver = new ResizeObserver(() => {
        if (workspace.current) Blockly.svgResize(workspace.current);
      });
      resizeObserver.observe(blocklyDiv.current);
    }
    return () => {
      if (workspace.current) {
        workspace.current.dispose();
        workspace.current = null;
      }
    };
  }, []);

  const handleRun = () => {
    const newMountain = generateRandomMountain();
    setMountainPos(newMountain);
    setPosition(INITIAL_POS);
    setStatus("🚀 Iniciando...");

    setTimeout(() => {
      runGameCode(
        workspace.current,
        INITIAL_POS,
        setPosition,
        setStatus,
        newMountain,
      );
    }, 50);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">
       Vuela sobre la meta... 
      </h1>
      <p >Para ganar este nivel, alcanza con volar sobre la bandera. No necesariamente debes quedar justo sobre ella, tampoco hay una manera para ganar infalible... 
       La idea es que vayas experimentando y entendiendo la lógica de cómo funcionan los bloques. A medida que avancemos de niveles se volverá más complicado ¡Buena Suerte! ✈️</p>
      <p>Pero... cuidado con la montaña ⛰️, le gusta cambiar de lugar.</p>
      <div className="main-layout">
        <div className="blockly-editor-container">
          <div ref={blocklyDiv} className="blockly-div" />
        </div>
        <div className="side-panel">
          <div className="simulation-board">
            <div
              className="actor"
              style={{ left: `${position.x}px`, top: `${position.y}px` }}
            >
              ✈️
            </div>
            <div
              className="mountain"
              style={{ left: `${mountainPos.x}px`, top: `${mountainPos.y}px` }}
            >
              ⛰️
            </div>
            <div
              className="goal"
              style={{ left: `${GOAL_POS.x}px`, top: `${GOAL_POS.y}px` }}
            >
              🚩
            </div>
          </div>
          <button onClick={handleRun} className="run-button">
            PROBAR SECUENCIA
          </button>
          <div className="status-bar">
            Estado: <span className="status-highlight">{status}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;
