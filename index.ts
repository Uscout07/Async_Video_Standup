import express from "express";
import helmet from "helmet";
import cors from "cors";
import {rateLimiter} from "./rate-limiter.ts";
const app = express();
const port = 5000;

app.use(cors());
app.use(helmet());
app.use(rateLimiter);

//routes
app.get("/", (req, res) => {
  res.send("Video Standup live on bun");
});

app.listen(port, ()=>{
  console.log(`server is running on port: ${port}`);
} ); 
