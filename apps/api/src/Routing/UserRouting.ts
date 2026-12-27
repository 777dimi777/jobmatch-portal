import { Router } from "express";

const router = Router();

router.get("/", (_request, response) => {
  response.status(200).json({ message: "User route is ready" });
});

export default router;
