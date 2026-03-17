import express              from "express";
import authorRoutes          from "./infrastructure/routers/AuthorRouters.js";
import { authorController }  from "./infrastructure/config/containerAuthor.js";

const app = express();
app.use(express.json());

app.use("/api", authorRoutes(authorController));

export default app;
