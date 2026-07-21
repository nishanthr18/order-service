import { runApp } from "./app.js";
import { env } from "./config/env.js";

const app = runApp();

app.listen(env.PORT ?? 6062, () => console.log(`Server running on port - ${env.PORT}`))