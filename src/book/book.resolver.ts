import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { BookService } from './book.service';
import { Book } from './entities/book.entity';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';
import { DeleteBookOutput } from './dto/delete-book.output';

@Resolver(() => Book)
export class BookResolver {
  constructor(private readonly bookService: BookService) {}

  @Mutation(() => Book)
  create(@Args('createBookInput') createBookInput: CreateBookInput) {
    return this.bookService.create(createBookInput);
  }

  @Query(() => [Book])
  findAll() {
    return this.bookService.findAll();
  }

  @Query(() => Book)
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.bookService.findOne(id);
  }

  @Mutation(() => Book)
  update(@Args("id", {type: ()=> Int}) id: number, @Args('updateBookInput') updateBookInput: UpdateBookInput) {
    return this.bookService.update(id, updateBookInput);
  }

  @Mutation(() => DeleteBookOutput)
  remove(@Args('id', { type: () => Int }) id: number) {
    return this.bookService.remove(id);
  }
}
