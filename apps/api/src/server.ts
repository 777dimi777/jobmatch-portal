import "dotenv/config";
import { createApp } from "./app.js";

const app = createApp();
const port = Number(process.env.API_PORT ?? 4000);

app.listen(port, () => {
  console.log(`JobMatch API listening at http://localhost:${port}`);
});
