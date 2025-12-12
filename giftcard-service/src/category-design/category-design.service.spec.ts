import { Test, TestingModule } from '@nestjs/testing';
import { CategoryDesignService } from './category-design.service';

describe('CategoryDesignService', () => {
  let service: CategoryDesignService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CategoryDesignService],
    }).compile();

    service = module.get<CategoryDesignService>(CategoryDesignService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
