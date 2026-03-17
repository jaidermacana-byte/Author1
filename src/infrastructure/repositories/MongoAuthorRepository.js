import AuthorRepository from "../../domain/repository/AuthorRepository.js";
import AuthorModel from "../database/models/Author.js";

export default class MongoAuthorRepository extends AuthorRepository {
  async save(author) {
    const doc = new AuthorModel(author);
    return await doc.save();
  }
  async findAll() {
    return await AuthorModel.find();
  }
}
