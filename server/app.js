import express from "express";
import registerRoutes from "./routes.js";
import bodyParser from "body-parser";

export default (port) => {
    const app = express();
    app.use(bodyParser.json());
    app.listen(port, () => console.log(`App started on port ${port}`));
    registerRoutes(app);
    return app;
}
