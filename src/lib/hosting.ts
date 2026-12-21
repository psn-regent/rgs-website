// Vercel functions have no persistent filesystem for the local editor.
export const isVercel = process.env.VERCEL === "1";
