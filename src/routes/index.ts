import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";


const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);

router.get("/health", (req, res) => {
  res.send({ status: "CrewStack API healthy" });
});

export default router;
