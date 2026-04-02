import express from "express";
import { generateQuestion ,evaluateAnswer,showAnswer,practiceSimilar} from "../controller/InterviewController.js";
import { generateResumeQuestion } from "../controller/Resume.js";
import { auth } from "../middleware/Auth.js";
import { upload } from "../middleware/Upload.js";
const router=express.Router();
router.post("/generate-question", auth, generateQuestion);
router.post("/evaluate", auth, evaluateAnswer);
router.get("/answer/:id", auth, showAnswer);
router.post("/similar/:id",auth,practiceSimilar);
router.post(
  "/resume-question",
  auth,
  upload.single("resume"),
  generateResumeQuestion
);

export default router;