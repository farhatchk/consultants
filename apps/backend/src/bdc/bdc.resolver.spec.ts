import { Test, TestingModule } from '@nestjs/testing';
import { BdcResolver } from './bdc.resolver';

describe('BdcResolver', () => {
  let resolver: BdcResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BdcResolver],
    }).compile();

    resolver = module.get<BdcResolver>(BdcResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
