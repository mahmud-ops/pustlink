import app from "./app";
import { config } from "./config";

async function main() {
  const port = config.port;

  try {
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (error) {
    console.log(`Error starting the server:`, error);
    process.exit(1);
  }
}

main();
