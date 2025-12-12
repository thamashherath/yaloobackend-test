import { Test, TestingModule } from '@nestjs/testing';
import { GiftcardCategoryService } from './giftcard-category.service';

describe('GiftcardCategoryService', () => {
  let service: GiftcardCategoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GiftcardCategoryService],
    }).compile();

    service = module.get<GiftcardCategoryService>(GiftcardCategoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
