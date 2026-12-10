import _ from "lodash";
import generatePosts from "../utils.js";

const perPage = 5;

export default (app) => {
  const posts = generatePosts();

  // BEGIN (write your solution here)
  app.get("/posts", (req, res) => {
    const rawPage = Number(req.query.page);
    const currentPage = !rawPage || rawPage < 1 ? 1 : rawPage;

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    const paginatedPosts = posts.slice(start, end);

    const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
    const prevPage = currentPage > 1 ? currentPage - 1 : 1;
    const nextPage = currentPage < totalPages ? currentPage + 1 : currentPage;

    return res.view("src/view/posts/index", {
      posts: paginatedPosts,
      page: currentPage,
      prevPage,
      nextPage,
    });
  });

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      return res.status(404).send("Page not found");
    }

    return res.view("src/view/posts/show", { post });
  });
  // END
};