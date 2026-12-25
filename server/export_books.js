import { books } from "./books.js";
import { writeFileSync } from "fs";

const books_data = JSON.stringify(books);

writeFileSync("books.json", books_data);