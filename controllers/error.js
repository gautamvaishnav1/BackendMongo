exports.err = (req, res) => {
  res.status(404).render("404", { currPage: "404", pageTitle: "404" });
};
