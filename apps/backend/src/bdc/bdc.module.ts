import { Module } from '@nestjs/common';
import { BdcService } from './bdc.service';
import { BdcResolver } from './bdc.resolver';

@Module({
  providers: [BdcService, BdcResolver]
})
export class BdcModule {}
