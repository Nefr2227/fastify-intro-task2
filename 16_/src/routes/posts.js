import generateId from "../utils.js";

export default (app) => {
  const posts = [];

  app.get("/posts/new", (req, res) => res.view("src/views/posts/new"));

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      res.status(404).send("Post not found");
      return;
    }
    res.view("src/views/posts/show", { post });
  });

  // BEGIN (write your solution here)
  
  // Создание поста
  app.post("/posts", (req, res) => {
    const { title, body } = req.body;

    // Валидация: название не короче 2 символов
    if (!title || title.length < 2) {
      req.flash("error", "Ошибка создания поста!");
      return res.redirect("/posts/new");
    }

    const post = {
      title,
      body,
      id: generateId(),
    };

    posts.push(post);

    // Записываем флеш-сообщение об успехе
    req.flash("success", "Пост был успешно создан!");
    res.redirect("/posts");
  });

  // Вывод списка постов
  app.get("/posts", (req, res) => {
    // Читаем флеш-сообщение. При чтении оно удаляется из сессии.
    const messages = {
      success: req.flash("success"),
      error: req.flash("error"),
    };

    res.view("src/views/posts/index", { posts, messages });
  });

  // END
};