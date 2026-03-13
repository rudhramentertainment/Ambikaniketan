import express from "express";
import {
  createCCAvenueOrder,
  handleCCAvenueResponse,
} from "../controller/ccavenueController.js";

const router = express.Router();

// Generate encrypted payment request
router.post("/ccavenue/create-order", createCCAvenueOrder);

// Handle redirect from CCAvenue (must be POST)
router.post("/ccavenue/response", handleCCAvenueResponse);

export default router;
