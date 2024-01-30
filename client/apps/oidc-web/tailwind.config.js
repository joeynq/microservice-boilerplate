import { resolve } from "path";

const getPath = (path) => resolve(__dirname, path);

export default {
  content: [getPath("./index.html"), getPath("./src/**/*.{js,ts,jsx,tsx}")],
  theme: {
    extend: {},
  },
  plugins: [],
};
