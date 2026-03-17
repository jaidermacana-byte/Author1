import Author from "../../domain/entities/Author.js";

export default class CreateAuthor {
  constructor(AuthorRepository) {
    this.AuthorRepository = AuthorRepository;
  }
  async execute({ name, nationality }) {
    const author = new Author({ name, nationality });
    return await this.AuthorRepository.save(author);
  }
}
