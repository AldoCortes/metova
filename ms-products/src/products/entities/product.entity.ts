import { ApiProperty } from '@nestjs/swagger';

export class Product {
    @ApiProperty({ description: 'Product ID', example: 1 })
    id: number;

    @ApiProperty({ description: 'Product name', example: 'Laptop Dell XPS 13' })
    name: string;

    @ApiProperty({ description: 'Product description', example: 'High-performance laptop for professionals' })
    description: string;

    @ApiProperty({ description: 'Product price', example: 1299.99 })
    price: number;

    @ApiProperty({ description: 'Company ID that owns the product', example: 1 })
    companyId: number;
}
