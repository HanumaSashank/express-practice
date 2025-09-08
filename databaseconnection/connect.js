import { Sequelize } from "sequelize";

const sequelize = new Sequelize("express_practice", "root", "Umbc@4589", {
  dialect: "mysql",

  host: "localhost",
});

export default sequelize;
