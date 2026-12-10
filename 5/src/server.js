import path from "node:path";
import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  await app.register(view, {
    engine: { pug },
    root: path.resolve("src/views"),
  });

  const users = getUsers();

  // BEGIN (write your solution here)
  app.get("/users", (request, reply) => {
    return reply.view("users/index.pug", { users });
  });

  app.get("/users/:id", (request, reply) => {
    const { id } = request.params;
    const user = users.find((item) => item.id === id);

    if (!user) {
      return reply.code(404).send("User not found");
    }

    return reply.view("users/show.pug", { user });
  });
  // END

  return app;
};