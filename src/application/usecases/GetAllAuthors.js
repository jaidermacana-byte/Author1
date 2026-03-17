export default class GetAllAuthors {
  constructor(AuthorRepository) {
    this.AuthorRepository = AuthorRepository;
  }
  async execute() {
    return await this.AuthorRepository.findAll();
  }
}
