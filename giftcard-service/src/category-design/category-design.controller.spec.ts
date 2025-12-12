import { Test, TestingModule } from '@nestjs/testing';
import { CategoryDesignController } from './category-design.controller';

describe('CategoryDesignController', () => {
  let controller: CategoryDesignController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryDesignController],
    }).compile();

    controller = module.get<CategoryDesignController>(CategoryDesignController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
