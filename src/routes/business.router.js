import { Router } from "express";
import {
  getBusinesses,
  createBusiness
} from "../controllers/business.controller.js";

const router = Router();

router.get("/", getBusinesses);
router.post("/", createBusiness);

export default router;
