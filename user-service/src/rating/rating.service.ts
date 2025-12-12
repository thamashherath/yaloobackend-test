import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UserService } from '../user/user.service';
import { LogClientService } from '../shared/log-client/log-client.service';

@Injectable()
export class RatingService {
  constructor(
    @InjectRepository(Rating)
    private ratingRepository: Repository<Rating>,
    private readonly logClientService: LogClientService,
    private readonly userService: UserService,
  ) {}

  async create(createRatingDto: CreateRatingDto): Promise<Rating> {
    const { user_mobile, rating } = createRatingDto;

    const user = await this.userService.getUserDetails(user_mobile);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    let existingRating = await this.ratingRepository.findOne({
      where: { user_id: user.id },
    });

    if (existingRating) {
      existingRating.rating = rating;
      const updatedRating = await this.ratingRepository.save(existingRating);

      await this.logClientService.log('update_rating', user.id, {
        rating: updatedRating.rating,
        rating_id: updatedRating.id,
      });

      return updatedRating;
    }

    const newRating = this.ratingRepository.create({
      user_id: user.id,
      rating,
    });

    const savedRating = await this.ratingRepository.save(newRating);

    await this.logClientService.log('create_rating', user.id, {
      rating: savedRating.rating,
      rating_id: savedRating.id,
    });

    return savedRating;
  }

  async getRatingByUserMobile(user_mobile: string): Promise<Rating | null> {
    const user = await this.userService.getUserDetails(user_mobile);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const rating = await this.ratingRepository.findOne({
      where: { user_id: user.id },
    });

    return rating;
  }

  async findAll(): Promise<Rating[]> {
    return this.ratingRepository.find({ relations: ['user'] });
  }
}
