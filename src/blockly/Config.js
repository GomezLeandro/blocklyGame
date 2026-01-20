import * as Blockly from "blockly/core";
import { toolboxConfig } from "./Toolbox";

export const injectBlockly = (element) => {
  const workspace = Blockly.inject(element, {
    toolbox: toolboxConfig,
    grid: { spacing: 20, length: 3, colour: "#b2b3b0", snap: true },
    trashcan: true,
    zoom: {
      controls: true,
      wheel: true,
      startScale: 1,
      maxScale: 3,
      minScale: 0.3,
      scaleSpeed: 1.2,
    },
  });

  workspace.addChangeListener((event) => {
    if (
      event.type === Blockly.Events.BLOCK_MOVE ||
      event.type === Blockly.Events.BLOCK_CREATE ||
      event.type === Blockly.Events.BLOCK_CHANGE
    ) {
      workspace.getAllBlocks().forEach((block) => {
        const rootBlock = block.getRootBlock();
        const svgRoot = block.getSvgRoot();

        if (svgRoot) {
          if (rootBlock.type !== "start_game") {
            svgRoot.style.opacity = "0.4";
            if (typeof block.setDisabled === "function") {
              block.setDisabled(true);
            }
          } else {
            svgRoot.style.opacity = "1";
            if (typeof block.setDisabled === "function") {
              block.setDisabled(false);
            }
          }
        }
      });
    }
  });

  return workspace;
};
