import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
@ObjectType()
export class Book {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(()=>String)
  title!: string;

  @Column()
  @Field(()=>String)
  author!: string;

  @CreateDateColumn()
  @Field(()=>Date)
  createdAt: Date

  @UpdateDateColumn()
  @Field(()=>Date)
  updatedAt: Date
}
