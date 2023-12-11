module.exports = {
  "**/*.{md,json}": ["prettier --write"],
  "**/*.{ts,tsx,cjs,js}": (filenames) => `eslint --fix ${filenames.join(" ")}`,
};
