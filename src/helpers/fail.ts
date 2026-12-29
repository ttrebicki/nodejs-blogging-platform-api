export const failImmediately = (message: string, error?: unknown) => {
  console.error(message, error instanceof Error ? error : "");
  process.exit(1);
};

export const fail = (message: string, error?: unknown) => {
  console.error(message, error instanceof Error ? error : "");
  process.exitCode = 1;
};
