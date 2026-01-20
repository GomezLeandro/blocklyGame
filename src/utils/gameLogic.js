import { javascriptGenerator } from "blockly/javascript";

const isOutOfBounds = (posicion, limits) => {
  return (
    posicion.x < limits.min ||
    posicion.x > limits.max ||
    posicion.y < limits.min ||
    posicion.y > limits.max
  );
};

const isSameTile = (posicion1, posicion2) => {
  return Math.abs(posicion1.x - posicion2.x) < 10 && Math.abs(posicion1.y - posicion2.y) < 10;
};

export const runGameCode = (workspace, initialPos, setPosition, setStatus, mountainCoord) => {
  const startBlock = workspace.getBlocksByType("start_game", false)[0];

  if (!startBlock) {
    setStatus("⚠️ Falta el bloque 'AL INICIAR SECUENCIA'");
    return;
  }

  const code = javascriptGenerator.blockToCode(startBlock);
  const STEP_SIZE = 50;
  const MOUNTAIN_COORD = mountainCoord;
  const GOAL_COORD = { x: 275, y: 325 };
  const LIMITS = { min: 0, max: 370 };

  let currentPosition = { ...initialPos };
  let lastDirection = "RIGHT";
  let moveQueue = [];

  const isMountainAhead = () => {
    let futurePosition = { ...currentPosition };
    if (lastDirection === "UP") futurePosition.y -= STEP_SIZE;
    if (lastDirection === "DOWN") futurePosition.y += STEP_SIZE;
    if (lastDirection === "LEFT") futurePosition.x -= STEP_SIZE;
    if (lastDirection === "RIGHT") futurePosition.x += STEP_SIZE;
    return isSameTile(futurePosition, MOUNTAIN_COORD);
  };

  const move = (direction) => {
    lastDirection = direction;
    let nextPosition = { ...currentPosition };

    if (direction === "UP") nextPosition.y -= STEP_SIZE;
    if (direction === "DOWN") nextPosition.y += STEP_SIZE;
    if (direction === "LEFT") nextPosition.x -= STEP_SIZE;
    if (direction === "RIGHT") nextPosition.x += STEP_SIZE;

    if (isOutOfBounds(nextPosition, LIMITS)) {
      moveQueue.push({ position: { ...currentPosition }, type: "OUT" });
      throw new Error("OUT");
    }

    currentPosition = nextPosition;

    if (isSameTile(currentPosition, MOUNTAIN_COORD)) {
      moveQueue.push({ position: { ...currentPosition }, type: "CRASH" });
      throw new Error("CRASH");
    }

    moveQueue.push({ position: { ...currentPosition }, type: "MOVE" });
  };

  try {
    window.isMountainAhead = isMountainAhead;
    window.move = move;
    eval(code);
  } catch (e) {}

  let i = 0;
  const animate = () => {
  if (i < moveQueue.length) {
    const { position, type } = moveQueue[i]; 
    setPosition(position);

    if (type === "CRASH") return setStatus("💥 ¡CHOCASTE CON LA MONTAÑA!");
    if (type === "OUT")   return setStatus("🚫 ¡TE SALISTE DEL MAPA!");

    i++;
    setTimeout(animate, 500);
  } else {
    const lastMove = moveQueue[moveQueue.length - 1]?.position || initialPos;
    const gano = isSameTile(lastMove, GOAL_COORD);
    
    setStatus(gano ? "🎉 ¡LLEGASTE!" : "🏁 Fin de secuencia.");
  }
};
  animate();
};