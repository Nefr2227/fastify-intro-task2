const runQuery = (db, sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) {
        reject(err);
        return;
      }
      resolve(this);
    });
  });

const getRow = (db, sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(row);
    });
  });

const getAll = (db, sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(rows);
    });
  });

export default (app, db) => {
  app.get("/products/new", (req, res) => {
    res.view("src/views/products/new");
  });

  // BEGIN (write your solution here)
  app.get("/products", async (req, res) => {
    const products = await getAll(db, "SELECT * FROM products");
    return res.view("src/views/products/index", { products });
  });

  app.post("/products", async (req, res) => {
    const { title, description, price } = req.body;
    await runQuery(
      db,
      "INSERT INTO products (title, description, price) VALUES (?, ?, ?)",
      [title, description, Number(price)]
    );
    return res.redirect("/products");
  });

  app.get("/products/:id", async (req, res) => {
    const product = await getRow(db, "SELECT * FROM products WHERE id = ?", [
      req.params.id,
    ]);

    if (!product) {
      return res.status(404).send("Product not found");
    }

    return res.view("src/views/products/show", { product });
  });
  // END
};