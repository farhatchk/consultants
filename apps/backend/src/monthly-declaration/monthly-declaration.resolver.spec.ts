import { Test, TestingModule } from '@nestjs/testing';
import { MonthlyDeclarationResolver } from './monthly-declaration.resolver';

describe('MonthlyDeclarationResolver', () => {
  let resolver: MonthlyDeclarationResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MonthlyDeclarationResolver],
    }).compile();

    resolver = module.get<MonthlyDeclarationResolver>(
      MonthlyDeclarationResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
