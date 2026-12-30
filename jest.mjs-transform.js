// Preact only publishes ES modules, which ts-jest leaves as they are. Compile
// them to CommonJS for the tests.
const ts = require('typescript');

module.exports = {
  process: (source) => ({
    code: ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
  }),
};
