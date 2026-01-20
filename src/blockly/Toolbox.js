export const toolboxConfig = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "Inicio",
      colour: "#FFB300",
      contents: [{ kind: "block", type: "start_game" }],
    },
    {
      kind: "category",
      name: "Movimientos",
      colour: "#03A9F4",
      contents: [
        { kind: "block", type: "move_up" },
        { kind: "block", type: "move_down" },
        { kind: "block", type: "move_left" },
        { kind: "block", type: "move_right" },
      ],
    },
    {
      kind: "category",
      name: "Repetición",
      colour: "#9575CD",
      contents: [{ kind: "block", type: "custom_repeat" }],
    },
    {
      kind: "category",
      name: "Lógica",
      colour: "#4DB6AC",
      contents: [{ kind: "block", type: "check_mountain_ahead" }],
    },
  ],
};
