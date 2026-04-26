import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { queryAnalytics } from "./analytics.service";

const analyticsQuerySchema = z.object({
  query: z.string().min(5).max(500)
});

export async function analyticsQueryController(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { query } = analyticsQuerySchema.parse(req.body);
    const result = await queryAnalytics(query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
