import { Test, TestingModule } from '@nestjs/testing';
import { GiftcardCategoryController } from './giftcard-category.controller';

describe('GiftcardCategoryController', () => {
  let controller: GiftcardCategoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GiftcardCategoryController],
    }).compile();

    controller = module.get<GiftcardCategoryController>(GiftcardCategoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
