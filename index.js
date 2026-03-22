const express = require("express");
const app = express();
const path=require("path");
const urlRoute = require("./routes/url");
const { connectToMongooDB } = require("./connect");
const PORT = 8001;
const URL=require("./models/url")
const staticRouter=require("./routes/staticRouter");
const cookieParser = require("cookie-parser");
const userRouter=require("./routes/user")

const {restrictToLoggedinUserOnly,checkAuth}=require("./middleware/auth")

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

app.use(express.static("public"));

connectToMongooDB("mongodb://localhost:27017/short-url")
.then(() => console.log("Mongodb connected"))
.catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });

  app.set("view engine","ejs")
  app.set("views",path.resolve("./views"))
app.get("/url/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true }
  );

  if (!entry) return res.status(404).send("Not found");

  res.redirect(entry.redirect);
});
app.use("/url",restrictToLoggedinUserOnly, urlRoute);
app.use("/",checkAuth,staticRouter);
app.use("/user",userRouter);

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`));

