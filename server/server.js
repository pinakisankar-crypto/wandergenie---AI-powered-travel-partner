import app from "./app.js";
import connectDB from "./config/db.config.js";

const port = process.env.PORT || 5000;

app.listen(port, async () => {
  await connectDB();
  console.log(`Server started on port ${port}`);
});
