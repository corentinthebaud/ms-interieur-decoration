// Load environment variables
import "dotenv/config";

// Check database connection
import "../database/checkConnection";

// Import Express app
import app from "./app";

const port = Number(process.env.PORT) || Number(process.env.APP_PORT) || 3010;

// Start server
app
  .listen(port, () => {
    console.info(`Server is listening on port ${port}`);
  })
  .on("error", (err: Error) => {
    console.error("Error:", err.message);
  });
