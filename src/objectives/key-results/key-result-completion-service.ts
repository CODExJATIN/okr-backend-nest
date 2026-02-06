import { KeyResultsDto } from './dto/key-result.dto';

export class KeyResultsCompletionService {
  isCompleted = (keyResultDto: KeyResultsDto) => {
    if (keyResultDto.progress === 100) return true;
    return false;
  };
}
