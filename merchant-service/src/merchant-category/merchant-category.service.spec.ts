import { Test, TestingModule } from '@nestjs/testing';
import { MerchantCategoryService } from './merchant-category.service';

describe('MerchantCategoryService', () => {
  let service: MerchantCategoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MerchantCategoryService],
    }).compile();

    service = module.get<MerchantCategoryService>(MerchantCategoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
