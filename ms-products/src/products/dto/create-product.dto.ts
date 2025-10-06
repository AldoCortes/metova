import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
    @ApiProperty({ description: 'Product name', example: 'Laptop Dell XPS 13' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'Product description', example: 'High-performance laptop for professionals' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ description: 'Product price', example: 1299.99 })
    @IsNumber()
    @IsNotEmpty()
    price: number;

    @ApiProperty({ description: 'Company ID that owns the product', example: 1 })
    @IsNumber()
    @IsNotEmpty()
    companyId: number;
}
