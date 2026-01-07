import { Request, Response } from "express";
import { IBookRepository } from "../domain/ports/BookRepository";
import { CreateBookDto } from "../dtos/books/CreateBook.dto";
import { bookValidation } from "../validators/BookValidator";

export const bookController = (repo: IBookRepository) => {
  const getBooks = async (req: Request, res: Response) => {
    try {
      const books = await repo.findAll();
      res.status(200).json({ data: books });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const getBookById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const book = await repo.findById(id);

      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }

      res.status(200).json({ data: book });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const createBook = async (
    req: Request<{}, {}, CreateBookDto>,
    res: Response
  ) => {
    try {
      const { error } = bookValidation(req.body);

      if (error) {
        return res.status(400).json({ message: error.details[0].message });
      }

      const existingBook = await repo.findByIsbn(req.body.isbn);
      if (existingBook) {
        return res
          .status(400)
          .json({ message: "Book with this ISBN already exists" });
      }

      const newBook = await repo.create(req.body);
      res
        .status(201)
        .json({ message: "Book created successfully", data: newBook });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const updateBook = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const existingBook = await repo.findById(id);

      if (!existingBook) {
        return res.status(404).json({ message: "Book not found" });
      }

      const updatedBook = await repo.update(id, req.body);
      res
        .status(200)
        .json({ message: "Book updated successfully", data: updatedBook });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const deleteBook = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const existingBook = await repo.findById(id);

      if (!existingBook) {
        return res.status(404).json({ message: "Book not found" });
      }

      const deleted = await repo.delete(id);
      if (deleted) {
        res.status(200).json({ message: "Book deleted successfully" });
      } else {
        res.status(400).json({ message: "Failed to delete book" });
      }
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  return {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
  };
};
