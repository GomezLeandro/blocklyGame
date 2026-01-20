import * as Blockly from "blockly/core";
import { javascriptGenerator } from "blockly/javascript";

export const defineCustomBlocks = () => {
  if (!Blockly.Blocks["start_game"]) {
    Blockly.Blocks["start_game"] = {
      init: function () {
        this.appendDummyInput().appendField("AL INICIAR SECUENCIA 🚩");
        this.appendStatementInput("STACK").setCheck(null);
        this.setColour("#FFB300");
        this.setTooltip("Punto de inicio del programa");
      },
    };
    javascriptGenerator.forBlock["start_game"] = (block) => {
      return javascriptGenerator.statementToCode(block, "STACK");
    };
  }

  const moves = [
    { id: "move_up", label: "Mover Arriba ⬆️", value: "UP", color: "#4FC3F7" },
    {
      id: "move_down",
      label: "Mover Abajo ⬇️",
      value: "DOWN",
      color: "#29B6F6",
    },
    {
      id: "move_left",
      label: "Mover Izquierda ⬅️",
      value: "LEFT",
      color: "#03A9F4",
    },
    {
      id: "move_right",
      label: "Mover Derecha ➡️",
      value: "RIGHT",
      color: "#039BE5",
    },
  ];

  moves.forEach((move) => {
    if (!Blockly.Blocks[move.id]) {
      Blockly.Blocks[move.id] = {
        init: function () {
          this.appendDummyInput().appendField(move.label);
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(move.color);
        },
      };
      javascriptGenerator.forBlock[move.id] = () => `move("${move.value}");\n`;
    }
  });

  if (!Blockly.Blocks["custom_repeat"]) {
    Blockly.Blocks["custom_repeat"] = {
      init: function () {
        this.appendDummyInput()
          .appendField("repetir")
          .appendField(new Blockly.FieldNumber(6, 1), "TIMES")
          .appendField("veces");
        this.appendStatementInput("DO").setCheck(null);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour("#9575CD");
      },
    };
    javascriptGenerator.forBlock["custom_repeat"] = (block) => {
      const times = block.getFieldValue("TIMES");
      const branch = javascriptGenerator.statementToCode(block, "DO");
      return `for (var i = 0; i < ${times}; i++) {\n${branch}}\n`;
    };
  }

  if (!Blockly.Blocks["check_mountain_ahead"]) {
    Blockly.Blocks["check_mountain_ahead"] = {
      init: function () {
        this.appendDummyInput().appendField("si hay montaña adelante ⛰️");
        this.appendStatementInput("IF_TRUE")
          .setCheck(null)
          .appendField("hacer");
        this.appendStatementInput("IF_FALSE")
          .setCheck(null)
          .appendField("sino");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour("#4DB6AC");
      },
    };
    javascriptGenerator.forBlock["check_mountain_ahead"] = (block) => {
      const branchTrue = javascriptGenerator.statementToCode(block, "IF_TRUE");
      const branchFalse = javascriptGenerator.statementToCode(
        block,
        "IF_FALSE",
      );
      return `if (isMountainAhead()) {\n${branchTrue}} else {\n${branchFalse}}\n`;
    };
  }
};
