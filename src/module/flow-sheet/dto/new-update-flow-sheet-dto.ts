//======================================================================================================================
import {
  IsOptional,
  IsString,
  IsUUID,
  IsNumber,
  IsBoolean,
  IsInt,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { VentMode, TrachType } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';
// ========================
// Vital Signs DTO
// ========================
class VitalSignsDto {
  @IsUUID()
  id: string;

  @IsOptional()
  @IsNumber()
  sp_o2?: number;

  @IsOptional()
  @IsNumber()
  pr?: number;

  @IsOptional()
  @IsNumber()
  hr?: number;
}

// ========================
// Status DTO
// ========================
class StatusDto {
  @IsUUID()
  id: string;

  // @IsOptional()
  // @IsBoolean()
  // isTolerated?: boolean | null;

  @IsOptional()
  @IsString()
  vent?: string;

  @IsOptional()
  @IsString()
  t_hme?: string;

  @IsOptional()
  @IsString()
  pmv?: string;

  @IsOptional()
  @IsString()
  wotv?: string;

  @IsOptional()
  @IsString()
  tcam?: string;
}

// ========================
// Off Vent Monitoring DTO
// ========================
class OffVentMonitoringDto {
  @IsUUID()
  id: string;

  @IsOptional()
  @IsString()
  monitoringMode?: string;
}

// ========================
// Measured Data DTO
// ========================
class MeasuredDataDto {
  @IsUUID()
  id: string;

  @IsOptional() @IsNumber() pip_cmh_2_o?: number;
  @IsOptional() @IsNumber() peep_cmh_2_o?: number;
  @IsOptional() @IsNumber() pmean_cmh_2_o?: number;
  @IsOptional() @IsNumber() leak_cmh_2_o?: number;
  // @IsOptional() @IsNumber() fi_o_2?: number;
  @IsOptional() @Type(() => Number) @IsInt() fi_o_2?: number;
  @IsOptional() @Type(() => String) @IsString() rise_time?: string;

  //@IsOptional() @IsString() rise_time?: string;
  @IsOptional() @IsNumber() mve_l_min?: number;
  @IsOptional() @IsNumber() vte_ml?: number;
  @IsOptional() @IsNumber() total_rate?: number;
  @IsOptional() @IsNumber() spont_rate?: number;
  @IsOptional() @IsNumber() i_time?: number;
  @IsOptional() @IsNumber() ie_ratio?: number;
}

// ========================
// Alarms Parameters DTO
// ========================
class AlarmsParametersDto {
  @IsUUID()
  id: string;

  @IsOptional() @IsNumber() hi_p?: number;
  @IsOptional() @IsNumber() lo_p?: number;
  @IsOptional() @IsNumber() low_ve?: number;
  @IsOptional() @IsNumber() apnea_s?: number;
}

// ========================
// Vent Setting DTO
// ========================
class VentSettingDto {
  @IsUUID()
  id: string;

  @IsOptional() @IsString() mode?: string;
  @IsOptional() @IsString() pr?: string;
  @IsOptional() @IsString() vt?: string;
  @IsOptional() @IsString() ipap?: string;
  @IsOptional() @IsString() peep?: string;
  @IsOptional() @IsString() fio2?: string;
  @IsOptional() @IsString() ps?: string;
  @IsOptional() @IsString() i_time?: string;
  @IsOptional() @IsString() ie_ratio?: string;
  @IsOptional() @IsString() rise_time?: string;
  @IsOptional() @IsString() i_trigger?: string;
  @IsOptional() @IsString() h20_temp?: string;
  @IsOptional() @IsString() hob?: string;
}

// ========================
// Vital Parameters DTO
// ========================
class VitalParametersDto {
  @IsUUID()
  id: string;

  @IsOptional() @IsNumber() hrBPM?: number;
  @IsOptional() @IsNumber() rrBPM?: number;
  @IsOptional() @IsNumber() spO2Pct?: number;

  // @IsOptional() @IsString() ventMode?: string;
  // @IsOptional() @IsString() trachType?: string;
  @IsOptional() @IsEnum(VentMode) ventMode?: VentMode;
  @IsOptional() @IsEnum(TrachType) trachType?: TrachType;
  @IsOptional() @IsString() trachSize?: string | null;
}

// ========================
// MAIN DTO
// ========================
export class NewUpdateFlowSheetDto {
  @IsOptional() @IsString() comments?: string;
  @IsOptional() @IsString() signature?: string;
  @IsOptional() @IsString() pmv?: string;
  @IsOptional() @IsString() trach_cuff?: string;
  @IsOptional() @IsString() trach_cuff_pressure?: string;
  // @IsOptional() @IsInt() cmh20?: number;
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  cmh20?: number;
  @IsOptional()
  @Type(() => VitalSignsDto)
  vital_signs?: VitalSignsDto;

  @IsOptional()
  @Type(() => StatusDto)
  status?: StatusDto;

  @IsOptional()
  @Type(() => OffVentMonitoringDto)
  off_vent_monitoring?: OffVentMonitoringDto;

  @IsOptional()
  @Type(() => MeasuredDataDto)
  measured_data?: MeasuredDataDto;

  @IsOptional()
  @Type(() => AlarmsParametersDto)
  alarms_parameters?: AlarmsParametersDto;

  @IsOptional()
  @Type(() => VentSettingDto)
  vent_setting?: VentSettingDto;

  @IsOptional()
  @Type(() => VitalParametersDto)
  vital_parameters?: VitalParametersDto;
}
