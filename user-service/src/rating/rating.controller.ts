import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { RatingService } from './rating.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { Rating } from './rating.entity';

@Controller('ratings')
export class RatingController {
  constructor(private readonly ratingService: RatingService) {}

  @Post('create')
  async create(@Body() createRatingDto: CreateRatingDto): Promise<Rating> {
    return this.ratingService.create(createRatingDto);
  }

  @Get('get-all')
  async findAll(): Promise<Rating[]> {
    return this.ratingService.findAll();
  }

  @Get(':mobile')
  async getRatingByUserMobile(@Param('user_mobile') mobile: string) {
    const rating = await this.ratingService.getRatingByUserMobile(mobile);
    return rating
      ? { rating: rating.rating } 
      : { message: 'No rating found for this user' };
  }

}
