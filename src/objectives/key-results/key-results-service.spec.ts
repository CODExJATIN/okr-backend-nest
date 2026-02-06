import { KeyResultsService } from './key-results.service';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../../prisma.service';
import { NotFoundException } from '@nestjs/common';

describe('KeyResultsService', () => {
  let keyResultsService: KeyResultsService;

  const mockPrismaService = {
    keyResult: {
      findMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        KeyResultsService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();
    keyResultsService = await module.resolve(KeyResultsService);
  });

  describe('getAll', () => {
    it('returns all key results from the database', async () => {
      const keyResults = [
        {
          id: '1',
          description: 'Nest',
          progress: 90,
          isCompleted: false,
          objectiveId: '2003',
        },
        {
          id: '2',
          description: 'Nest',
          progress: 50,
          isCompleted: false,
          objectiveId: '1003',
        },
      ];

      mockPrismaService.keyResult.findMany.mockResolvedValue(keyResults);

      const result = await keyResultsService.getAll();

      expect(result).toEqual(keyResults);
      expect(mockPrismaService.keyResult.findMany).toHaveBeenCalled();
    });
  });

  describe('getByObjectiveId', () => {
    it('should return key results for specified objectiveId', async () => {
      const keyResults = [
        {
          id: '1',
          description: 'Nest',
          progress: 90,
          isCompleted: false,
          objectiveId: 2003,
        },
        {
          id: '2',
          description: 'Nest',
          progress: 50,
          isCompleted: false,
          objectiveId: 2003,
        },
        {
          id: '3',
          description: 'Nest',
          progress: 90,
          isCompleted: false,
          objectiveId: 2003,
        },
      ];

      mockPrismaService.keyResult.findMany.mockResolvedValue(keyResults);

      const result = await keyResultsService.getAllByObjectiveId(2003);

      expect(result).toEqual(keyResults);
      expect(mockPrismaService.keyResult.findMany).toHaveBeenCalled();
    });

    it('should throw an error if no objective found with specified objectiveId', async () => {
      mockPrismaService.keyResult.findMany.mockRejectedValue(
        new NotFoundException('Key Results for given objectiveId not found'),
      );

      const result = keyResultsService.getAllByObjectiveId(2000);
      await expect(result).rejects.toThrow(NotFoundException);
    });
  });
});
