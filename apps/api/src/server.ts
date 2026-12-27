import "dotenv/config";
import { createApp } from "./app.js";
import userRouter from "./Routing/UserRouting.js";
import recommendationRouter from "./Routing/RecommendationRouting.js";
import candidateRouter from "./Routing/CandidateRouting.js";
import jobRouter from "./Routing/JobRouting.js";
const app = createApp();

app.use("/api/users", userRouter);
app.use("/api/recommendations", recommendationRouter);
app.use("/api/candidates", candidateRouter);
app.use("/api/jobs", jobRouter);
app.use((_request, response) => {
  response.status(404).json({ message: "Endpoint not found" });
});
const port = Number(process.env.API_PORT ?? 4000);

app.listen(port, () => {
  console.log(`JobMatch API listening at http://localhost:${port}`);
});
