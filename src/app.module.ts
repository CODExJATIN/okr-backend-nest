import { Module } from '@nestjs/common';
import {ObjectiveModule} from "./objective/objective.module";
import { KeyResultsModule } from './key-results/key-results.module';

@Module({
  imports: [ObjectiveModule, KeyResultsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
