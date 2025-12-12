import { Test, TestingModule } from '@nestjs/testing';
import { MerchantCategoryController } from './merchant-category.controller';

describe('MerchantCategoryController', () => {
  let controller: MerchantCategoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MerchantCategoryController],
    }).compile();

    controller = module.get<MerchantCategoryController>(MerchantCategoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
