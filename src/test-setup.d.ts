// Makes @testing-library/jest-dom's custom matchers (toBeInTheDocument,
// toHaveClass, toBeDisabled, …) visible to the TypeScript compiler. The runtime
// registration lives in vitest.setup.ts, but that file is outside tsconfig's
// include, so this declaration (under src/) is what tsc picks up.
import "@testing-library/jest-dom/vitest";
