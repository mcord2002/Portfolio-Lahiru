import { IsOptional, IsString } from 'class-validator';

export class UpdateSettingsDto {
  @IsOptional()
  @IsString()
  hero_title?: string;

  @IsOptional()
  @IsString()
  hero_subtitle?: string;

  @IsOptional()
  @IsString()
  hero_role?: string;

  @IsOptional()
  @IsString()
  hero_bio?: string;

  @IsOptional()
  @IsString()
  about_bio?: string;

  @IsOptional()
  @IsString()
  about_education?: string;

  @IsOptional()
  @IsString()
  about_degree?: string;

  @IsOptional()
  @IsString()
  about_goals?: string;

  @IsOptional()
  @IsString()
  profile_image?: string;

  @IsOptional()
  @IsString()
  contact_email?: string;

  @IsOptional()
  @IsString()
  contact_location?: string;
}
