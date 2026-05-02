import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BookService {

  constructor(@InjectRepository(Book) private bookRepo: Repository<Book>){}

  async create(createBookInput: CreateBookInput) {
    await this.bookRepo.create(createBookInput)
  }

  async findAll() {
    const foundedBooks = await this.bookRepo.find()
    if(foundedBooks.length>0) return foundedBooks
    return []
  }

  async findOne(id: number) {
    const foundedBook = await this.bookRepo.findOne({where: {id}})
    if(!foundedBook) throw new BadRequestException("book is not found")
    return foundedBook
  }

  async update(id: number, updateBookInput: UpdateBookInput) {
    const foundedBook = await this.bookRepo.findOne({where: {id}})
    if(!foundedBook) throw new BadRequestException("book is not found")
    return `This action updates a #${id} book`;
  }

  async remove(id: number) {
    const foundedBook = await this.bookRepo.findOne({where: {id}})
    if(!foundedBook) throw new BadRequestException("book is not found")
    const deleteCount = await this.bookRepo.delete(id)
    return {deleteCount: deleteCount.affected ?? 0}
  }
}
