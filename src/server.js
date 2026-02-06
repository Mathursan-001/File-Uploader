import express from "express";
import uploadRoutes from "./routes/uploadRoute.js";
import "dotenv/config";

const app = express();

app.use(express.json());
app.use("/api/upload", uploadRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


export default app;
