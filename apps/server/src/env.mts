import { configEnv, e } from "@withtahmid/safenv";

export const env = configEnv(process.env, {
    PORT: e.number().default(3000),
    NODE_ENV: e.string(),
});
