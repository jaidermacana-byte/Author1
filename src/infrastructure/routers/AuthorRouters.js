import { Router } from "express";

export default function authorRoutes(controller) {
  const router = Router();
  router.post("/authors", (req, res) => controller.create(req, res));
  router.get("/authors",  (req, res) => controller.getAll(req, res));
  return router;
}
