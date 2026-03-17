import MongoAuthorRepository from "../repositories/MongoAuthorRepository.js";
import CreateAuthor           from "../../application/usecases/CreateAuthor.js";
import GetAllAuthors          from "../../application/usecases/GetAllAuthors.js";
import AuthorController       from "../controllers/AuthorController.js";

const repository       = new MongoAuthorRepository();
const createAuthor     = new CreateAuthor(repository);
const getAllAuthors     = new GetAllAuthors(repository);
const authorController = new AuthorController({ createAuthor, getAllAuthors });

export { authorController };
