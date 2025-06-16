import { Test, TestingModule } from '@nestjs/testing';
import { DevisResolver } from './devis.resolver';

describe('DevisResolver', () => {
  let resolver: DevisResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DevisResolver],
    }).compile();

    resolver = module.get<DevisResolver>(DevisResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
