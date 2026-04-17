import { Controller, Get } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get('details')
  async getReviewsWithDetails() {
    return await this.reviewsService.getReviewsWithDetails();
  }

  @Get('book-stats')
  async getBooksWithReviewCounts() {
    return await this.reviewsService.getBooksWithReviewCounts();
  }
}
