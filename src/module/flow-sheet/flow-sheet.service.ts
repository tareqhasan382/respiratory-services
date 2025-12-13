import { Injectable, NotFoundException, BadRequestException,ConflictException,InternalServerErrorException,Logger } from '@nestjs/common';
import { CreateFlowSheetDto } from './dto/create-flow-sheet.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { Response } from 'express';
import { TrachType, VentMode } from '@prisma/client';

@Injectable()
export class FlowSheetService {
  private readonly logger = new Logger(FlowSheetService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(createFlowSheetDto: CreateFlowSheetDto) {
    const data = await this.prisma.flowSheet.create({data: createFlowSheetDto});
    return data;
  }

  async findAll() {
    return this.prisma.flowSheet.findMany({ orderBy: { createdAt: 'desc' }, // newest first
      include: {
        off_vent_monitoring: true,
        measured_data: true,
        alarms_parameters: true,
        vent_setting: true,
        vital_parameters: true,
        vital_signs:true,
        status: true,

      },});
  }

  async patientCareAssignmentById(id: string) {
    if (!id) {
      throw new BadRequestException('ID is required');
    }
    const isExists = await this.prisma.flowSheet.findUnique({
      where: { patientCareAssignmentId:id }
    });
    if (!isExists) {
      throw new NotFoundException(`FlowSheet with ID ${id} not found`);
    }
    return this.prisma.flowSheet.findUnique({where: { patientCareAssignmentId:id }, include: {
        off_vent_monitoring: true,
        measured_data: true,
        alarms_parameters: true,
        vent_setting: true,
        vital_parameters: true,
        vital_signs:true,
        status: true,
      }});
  }
  async findOne(id: string) {
    if (!id) {
      throw new BadRequestException('ID is required');
    }
    const isExists = await this.prisma.flowSheet.findUnique({
      where: { id }
    });
    if (!isExists) {
      throw new NotFoundException(`FlowSheet with ID ${id} not found`);
    }
    return this.prisma.flowSheet.findUnique({where: { id }, include: {
        off_vent_monitoring: true,
        measured_data: true,
        alarms_parameters: true,
        vent_setting: true,
        vital_parameters: true,
        vital_signs:true,
        status: true,
      }});
  }

  // async update(id: string, dto: UpdateFlowSheetDto) {
  //   if (!id) {
  //     throw new BadRequestException('ID is required');
  //   }
  //   const isExists = await this.prisma.flowSheet.findUnique({
  //     where: { id }
  //   });
  //   if (!isExists) {
  //     throw new NotFoundException(`FlowSheet with ID ${id} not found`);
  //   }
  //   const data = await this.prisma.flowSheet.update({where: { id },
  //     data: dto,})
  //   return data;
  // }
  async update(id: string, updateFlowSheetDto: any) {
    //console.log("updateFlowSheetDto---------------------->",updateFlowSheetDto)
    if (!id) {
      throw new BadRequestException('ID is required');
    }
    if (updateFlowSheetDto?.measured_data) {
      const { fi_o_2, rise_time } = updateFlowSheetDto.measured_data;

      // Validate fi_o_2 must be integer (nullable)
      if (fi_o_2 !== undefined && fi_o_2 !== null) {
        const n = Number(fi_o_2);
        if (!Number.isInteger(n)) {
          throw new BadRequestException(`fi_o_2 must be an integer`);
        }
        updateFlowSheetDto.measured_data.fi_o_2 = n;
      }

      // Validate rise_time must be string (nullable)
      if (rise_time !== undefined && rise_time !== null) {
        if (typeof rise_time !== 'string') {
          throw new BadRequestException(`rise_time must be a string`);
        }
        updateFlowSheetDto.measured_data.rise_time = rise_time;
      }
    }
    if (updateFlowSheetDto?.vital_parameters) {
      const { ventMode, trachType } = updateFlowSheetDto?.vital_parameters;

      // Helper to check enum
      const validateEnum = (value: string, enumObj: any, fieldName: string) => {
        if (value === undefined || value === null) return;
        if (!Object.values(enumObj).includes(value)) {
          throw new BadRequestException(
            `${fieldName} invalid. Allowed values: ${Object.values(enumObj).join(', ')}`
          );
        }
      };

      // Validate enums
      validateEnum(ventMode, VentMode, 'ventMode');
      validateEnum(trachType, TrachType, 'trachType');
    }
try {


    // Check if flow sheet exists
    const existingFlowSheet = await this.prisma.flowSheet.findUnique({
      where: { id }
    });

    if (!existingFlowSheet) {
      throw new NotFoundException(`FlowSheet with ID ${id} not found`);
    }

    // Use transaction to update all related records
    return this.prisma.$transaction(async (prisma) => {
      // Extract main flow sheet data (excluding nested relations)
      const {
        off_vent_monitoring,
        measured_data,
        alarms_parameters,
        vent_setting,
        vital_parameters,
        vital_signs,
        status,
        ...flowSheetData
      } = updateFlowSheetDto;

      // Update main flow sheet
      const updatedFlowSheet = await prisma.flowSheet.update({
        where: { id },
        data: flowSheetData,
        include: {
          off_vent_monitoring: true,
          measured_data: true,
          alarms_parameters: true,
          vent_setting: true,
          vital_parameters: true,
          vital_signs:true,
          status: true,
        }
      });

      // Update related records if provided
      if (off_vent_monitoring) {
        await prisma.offVentMonitoring.upsert({
          where: { flowSheetId: id },
          update: off_vent_monitoring,
          create: {
            ...off_vent_monitoring,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }

      if (measured_data) {
        await prisma.measuredData.upsert({
          where: { flowSheetId: id },
          update: measured_data,
          create: {
            ...measured_data,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }

      if (alarms_parameters) {
        await prisma.alarmsParameters.upsert({
          where: { flowSheetId: id },
          update: alarms_parameters,
          create: {
            ...alarms_parameters,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }

      if (vent_setting) {
        await prisma.ventSetting.upsert({
          where: { flowSheetId: id },
          update: vent_setting,
          create: {
            ...vent_setting,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }

      if (vital_parameters) {
        await prisma.vitalParameters.upsert({
          where: { flowSheetId: id },
          update: vital_parameters,
          create: {
            ...vital_parameters,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }
      if (vital_signs) {
        await prisma.vitalSigns.upsert({
          //where: { id: vital_signs.id },
          where: { flowSheetId: id },
          update: vital_signs,
          create: {
            ...vital_signs,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }
      // if (vital_signs) {
      //   console.log("vital_signs--------------->", vital_signs);
      //   const existing = await prisma.vitalSigns.findUnique({ where: { id: vital_signs.id } });
      //   const { id: incomingId, ...payload } = vital_signs;
      //   if (existing) {
      //     await prisma.vitalSigns.update({
      //       where: { id: vital_signs.id },
      //       data: payload,
      //     });
      //   }
      // }
      if (status) {
        await prisma.flowSheetStatus.upsert({
         // where: { id: status.id },
          where: { flowSheetId: id },
          update: status,
          create: {
            ...status,
            flowSheetId: id,
            patientId: existingFlowSheet.patientId,
          }
        });
      }
      // if (status) {
      //   console.log("status--------------->", status);
      //   const existing = await prisma.flowSheetStatus.findUnique({ where: { id: status.id } });
      //   const { id: incomingId, ...payload } = status;
      //   if (existing) {
      //     await prisma.flowSheetStatus.update({
      //       where: { id:status.id },
      //       data: payload,
      //     });
      //   }
      // }
      // Return the updated flow sheet with all relations
      return prisma.flowSheet.findUnique({
        where: { id },
        include: {
          off_vent_monitoring: true,
          measured_data: true,
          alarms_parameters: true,
          vent_setting: true,
          vital_parameters: true,
          vital_signs:true,
          status: true,
        }
      });
    });
}catch(error) {
  console.error("error------>", error);
  this.logger?.error('Failed to update flowSheet', error);
  throw new InternalServerErrorException(error);
}
  }
  async remove(id: string) {
    if (!id) {
      throw new BadRequestException('ID is required');
    }
    try {
      const isExists = await this.prisma.flowSheet.findUnique({
        where: { id }
      });
      if (!isExists) {
        throw new NotFoundException(`FlowSheet with ID ${id} not found`);
      }

      return await this.prisma.flowSheet.delete({
        where: { id }
      });

    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error; // Re-throw NotFoundException as is
      }
      // Handle Prisma specific errors
      if (error.code === 'P2025') {
        // Record to delete does not exist
        throw new NotFoundException(`FlowSheet with ID ${id} not found`);
      }
      if (error.code === 'P2003') {
        // Foreign key constraint violation
        throw new ConflictException('Cannot delete FlowSheet due to existing references');
      }
      // Log unexpected errors
      console.error(`Failed to delete FlowSheet ${id}: ${error}`);

      throw new InternalServerErrorException('Failed to delete FlowSheet');
    }
  }
}
