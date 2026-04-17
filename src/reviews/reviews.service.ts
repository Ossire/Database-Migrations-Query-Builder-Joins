import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Book } from '../books/entities/book.entity';

export interface ReviewDetailsRaw {
  userName: string;
  bookTitle: string;
  rating: number;
  comment: string | null;
}

export interface BookStatsRaw {
  bookTitle: string;
  bookAuthor: string;
  review_count: string;
}

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewsRepository: Repository<Review>,
    @InjectRepository(Book)
    private readonly booksRepository: Repository<Book>,
  ) {}

  async getReviewsWithDetails(): Promise<ReviewDetailsRaw[]> {
    const rawData = await this.reviewsRepository
      .createQueryBuilder('review')
      .innerJoin('review.user', 'user')
      .innerJoin('review.book', 'book')
      .select([
        'user.name AS "userName"',
        'book.title AS "bookTitle"',
        'review.rating AS "rating"',
        'review.comment AS "comment"',
      ])
      .getRawMany();

    return rawData as ReviewDetailsRaw[];
  }

  async getBooksWithReviewCounts(): Promise<BookStatsRaw[]> {
    const rawData = await this.booksRepository
      .createQueryBuilder('book')
      .leftJoin('book.reviews', 'review')
      .select(['book.title AS "bookTitle"', 'book.author AS "bookAuthor"'])
      .addSelect('COUNT(review.id)', 'review_count')
      .groupBy('book.id')
      .getRawMany();

    return rawData as BookStatsRaw[];
  }
}
