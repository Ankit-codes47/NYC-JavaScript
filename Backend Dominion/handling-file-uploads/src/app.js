import express from "express";
import morgan from "morgan";

const app = express();

//middleware
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (rq, res) => {
  res.send("hello laude");
});



export default app;
