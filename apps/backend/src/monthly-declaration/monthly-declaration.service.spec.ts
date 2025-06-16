import { Test, TestingModule } from '@nestjs/testing';
import { MonthlyDeclarationService } from './monthly-declaration.service';

describe('MonthlyDeclarationService', () => {
  let service: MonthlyDeclarationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MonthlyDeclarationService],
    }).compile();

    service = module.get<MonthlyDeclarationService>(MonthlyDeclarationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
