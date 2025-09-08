import { Sequelize } from "sequelize";
import sequelize from "../databaseconnection/connect.js";

export const student = sequelize.define("student", {
  studentname: { type: Sequelize.STRING, allowNull: false },
  studentId: { type: Sequelize.STRING, allowNull: false, primaryKey: true },
  creditsearned: { type: Sequelize.INTEGER, allowNull: false },
});

export const course = sequelize.define("course", {
  courseId: { type: Sequelize.STRING, allowNull: false, primaryKey: true },
  InstructorID: { type: Sequelize.STRING, allowNull: false },
  coursename: { type: Sequelize.STRING, allowNull: false },
  Instructorname: { type: Sequelize.STRING, allowNull: false },
});
