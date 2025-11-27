const express = require("express");
const app = express();
require('dotenv').config();
const cors = require('cors');
const db = require("./models");

app.use(express.json());
app.use(cors())
app.use("/api/inventory", require("./routes/inventory.routes"));

db.sequelize.authenticate().then(() => {
  console.log("Database connected");
  app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
}).catch((err) => {
    console.log('error connecting database', err)
});