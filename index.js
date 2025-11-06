const express = require("express");
const app = express();
const port = 3005;
const db = require("./models");
const userRouter = require("./routes/user");
const expenseRouter = require("./routes/expense");
const dailyallowanceRouter = require("./routes/dailyallowance");
const categoryRouter = require("./routes/category");
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.use("/api/user", userRouter);
app.use("/api/expense", expenseRouter);
app.use("/api/dailyallowance", dailyallowanceRouter);
app.use("/api/category", categoryRouter);

db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`server running at http://localhost:${port}`)
  );
});
