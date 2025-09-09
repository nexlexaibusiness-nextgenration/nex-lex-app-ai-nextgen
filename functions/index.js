// This file MUST export at least one function.
// If this file does not export any functions, the Functions Emulator will report a load failure.
// Ensure that this file loads without any errors when run with `node functions/index.js` command.

// A very simple HTTP function (not callable, just an express-like function)
exports.helloWorld = (req, res) => {
  res.send("Hello from Firebase!");
};

