import Express from "express";
import { config } from "./config/config";
import Users from "./controllers/user.controller";

const app = Express();
const port = config.appPort;

app.use(Express.json({ limit: "10kb" }));

app.post("/users", Users.create);
app.get("/users", Users.getAll);
app.get("/users/:id", Users.getById);
app.put("/users/:id", Users.update);
app.delete("/users/:id", Users.remove);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
