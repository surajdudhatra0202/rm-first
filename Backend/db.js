import mongoose from "mongoose";

mongoose
  .connect( process.env.MONGO_URL , {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connect"))
  .catch((e) => console.error("DB connection error : ", e));
