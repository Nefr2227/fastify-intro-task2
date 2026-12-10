import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import yup from "yup";
import { generateId } from "./utils.js";

export default async () => {
  const app = fastify();

  const articles = [];

  await app.register(view, { engine: { pug } });
  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));

  app.get("/articles", (req, res) => {
    res.view("src/views/articles/index", { articles });
  });

  // BEGIN (write your solution here)
  const schema = yup.object({
    title: yup
      .string()
      .trim()
      .min(2, "Название не должно быть короче двух символов")
      .test(
        "unique-title",
        "Статья с таким названием уже существует",
        (value) => {
          if (!value) return true;
          return !articles.some(
            (article) => article.title.toLowerCase() === value.toLowerCase()
          );
        }
      ),
    text: yup
      .string()
      .trim()
      .min(10, "Статья должна быть не короче 10 символов"),
  });

  app.get("/articles/new", (req, res) => {
    return res.view("src/views/articles/new", { data: {}, errors: [] });
  });

  app.post("/articles", async (req, res) => {
    const data = {
      title: req.body.title ?? "",
      text: req.body.text ?? "",
    };

    try {
      const validData = await schema.validate(data, { abortEarly: false });
      const article = {
        id: generateId(),
        title: validData.title,
        text: validData.text,
      };

      articles.push(article);

      return res.redirect("/articles");
    } catch (err) {
      const errors = err.inner?.length ? err.inner.map((e) => e.message) : [err.message];
      return res.code(422).view("src/views/articles/new", { data, errors });
    }
  });
  // END

  app.get("/articles/:id", (req, res) => {
    const article = articles.find(({ id }) => id === req.params.id);

    if (!article) {
      return res.status(404).send("article not found");
    }

    return res.view("src/views/articles/show", { article });
  });

  return app;
};
