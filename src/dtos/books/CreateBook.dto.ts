export interface CreateBookDto {
    isbn: string,
    title: string,
    year: number,
    authorId?: number,
    publisherId?: number,
    categoryId?: number,
}