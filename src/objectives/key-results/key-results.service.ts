import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { KeyResultsDto } from './dto/key-result.dto';
import { ObjectiveNotFoundError } from '../errors/objectiveNotFoundError';
import { KeyResultLimitExceedError } from './errors/key-result-limit-exceed.error';
import { NotFoundError } from 'rxjs';

@Injectable()
export class KeyResultsService {
  constructor(private readonly prismaService: PrismaService) {}

  getAll() {
    return this.prismaService.keyResult.findMany();
  }

  async getAllByObjectiveId(objectiveId: number) {
    const result = await this.prismaService.keyResult.findMany({
      where: { objective_id: Number(objectiveId) },
    });

    if (!result) {
      throw new NotFoundException(
        'Key Results for given objectiveId not found',
      );
    }

    return result;
  }

  async createKeyResult(keyResultDto: KeyResultsDto, objectiveId: number) {
    const objective = await this.prismaService.objective.findUnique({
      where: { id: objectiveId },
      include: { keyResults: true },
    });
    if (!objective) {
      throw new ObjectiveNotFoundError(objectiveId);
    }
    const keyResultLength = objective.keyResults.length;

    if (keyResultLength > 2) {
      throw new KeyResultLimitExceedError(objective.title);
    }
    return this.prismaService.keyResult.create({
      data: {
        ...keyResultDto,
        objective_id: objectiveId,
      },
    });

    return null;
  }
}
