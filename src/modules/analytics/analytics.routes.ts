import { Router } from "express";
import { analyticsQueryController } from "./analytics.controller";

export const analyticsRouter = Router();

analyticsRouter.post("/query", analyticsQueryController);
