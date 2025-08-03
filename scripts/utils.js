function parseCommand(text) {
  const [cmd, ...args] = text.trim().split(" ");
  return { command: cmd.toUpperCase(), args };
}

module.exports = { parseCommand };
