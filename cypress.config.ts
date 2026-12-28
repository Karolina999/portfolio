import { defineConfig } from "cypress";

export default defineConfig({
  video: false,
  e2e: {
    baseUrl: "http://localhost:3000",
    supportFile: false,
    // The first requests through a freshly started test browser are slow.
    defaultCommandTimeout: 10_000,
  },
});
