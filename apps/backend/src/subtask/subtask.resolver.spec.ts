import { Test, TestingModule } from '@nestjs/testing';
import { SubtaskResolver } from './subtask.resolver';

describe('SubtaskResolver', () => {
  let resolver: SubtaskResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SubtaskResolver],
    }).compile();

    resolver = module.get<SubtaskResolver>(SubtaskResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
