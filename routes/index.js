import express from "express";
import {
  addstudent,
  getstudentdetails,
  updatestudentdetails,
  deletestudent,
  getallstudentdetails,
} from "../controllers/studentcontrollers.js";

export const router = express.Router();

router.route("/").post(addstudent).get(getallstudentdetails);

router
  .route("/:studentid")
  .get(getstudentdetails)
  .put(updatestudentdetails)
  .delete(deletestudent);
