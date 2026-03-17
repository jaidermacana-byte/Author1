export default class AuthorController {
  constructor({ createAuthor, getAllAuthors }) {
    this.createAuthor  = createAuthor;
    this.getAllAuthors  = getAllAuthors;
  }
  async create(req, res) {
    try {
      const author = await this.createAuthor.execute(req.body);
      res.status(201).json(author);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
  async getAll(req, res) {
    try {
      const authors = await this.getAllAuthors.execute();
      res.status(200).json(authors);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}
