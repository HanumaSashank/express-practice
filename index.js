import express from "express";
import { Sequelize } from "sequelize";
import sequelize from "./databaseconnection/connect.js";
import { student } from "./models/student.js";
import { router } from "./routes/index.js";
import { getmylocweatherdetails } from "./controllers/weather.js";

const app = express();
const PORT = 3000;

sequelize
  .sync()
  .then(() => {
    console.log("Database & tables created!");
  })
  .catch((error) => {
    console.error("Error creating database & tables:", error);
  });

app.use(express.json());
app.use("/students", router);
// app.use("/students/:studentid", router2);

app.get("/weather", getmylocweatherdetails);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
