import express from "express";

import { getMockReport, startMockSession, submitMockAnswer,getInterviewHistory } from "../controller/MockController.js";

import { auth } from "../middleware/Auth.js";

const router=express.Router();
router.post("/start", auth,  startMockSession);
router.post("/submit/:sessionId", auth, submitMockAnswer);
router.get("/report/:sessionId", auth, getMockReport);

router.get(
  "/history",
  auth,
  getInterviewHistory
);
//router.post("/",aiAdvisory);
export default router;