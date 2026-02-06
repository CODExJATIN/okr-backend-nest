import { KeyResultsCompletionService } from './key-result-completion-service';
import { KeyResultsDto } from './dto/key-result.dto';
import { Test } from '@nestjs/testing';

describe('KeyResultCompletionService', () => {
  describe('isCompleted', () => {
    let keyResultsCompletionService: KeyResultsCompletionService;
    beforeEach(async () => {
      const moduleReference = await Test.createTestingModule({
        providers: [KeyResultsCompletionService],
      }).compile();
      keyResultsCompletionService = moduleReference.get(
        KeyResultsCompletionService,
      );
    });

    it('should return true when progress is completed i.e., 100', () => {
      const keyResultServiceDto: KeyResultsDto = {
        description: 'nestjs',
        progress: 100,
      };
      const result =
        keyResultsCompletionService.isCompleted(keyResultServiceDto);

      expect(result).toBeTruthy();
    });

    it('should return false when progress is not completed i.e., < 100', () => {
      const keyResultServiceDto: KeyResultsDto = {
        description: 'nestjs',
        progress: 10,
      };
      const result =
        keyResultsCompletionService.isCompleted(keyResultServiceDto);

      expect(result).toBeFalsy();
    });
  });
});
