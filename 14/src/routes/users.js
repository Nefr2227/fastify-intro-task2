import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  
  // 1. Регистрация пользователя (POST)
  app.post("/users", (req, res) => {
    // Извлекаем поля, которые ожидает тест (и шаблон)
    const { firstName, lastName, email } = req.body;
    
    // Генерируем токен и ID
    const token = generateToken();
    const id = generateId();

    // Создаём пользователя с нужными полями
    const user = { id, firstName, lastName, email, token };
    users.push(user);

    // Устанавливаем токен в куку
    res.setCookie("token", token, { path: "/" });

    // Редирект на страницу пользователя
    res.redirect(`/users/${id}`);
  });

  // 2. Просмотр пользователя (GET)
  app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    
    // Ищем пользователя в массиве
    const user = users.find((u) => u.id === id);
    
    // Получаем токен из куки
    const { token } = req.cookies;

    // Проверка: пользователь существует и токен совпадает
    if (!user || user.token !== token) {
      res.status(404).send("User not found");
      return;
    }

    // Отрисовываем страницу с данными пользователя
    // Передаем объект user, чтобы шаблон мог взять user.firstName и т.д.
    res.view("src/views/users/show.pug", { user });
  });

  // END
};