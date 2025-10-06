import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new product', () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        companyId: 1,
      };

      const result = service.create(createProductDto);

      expect(result).toEqual({
        id: 1,
        ...createProductDto,
      });
      expect(service.findAll()).toHaveLength(1);
    });

    it('should increment id for each new product', () => {
      const createProductDto1: CreateProductDto = {
        name: 'Product 1',
        description: 'Description 1',
        price: 10.00,
        companyId: 1,
      };

      const createProductDto2: CreateProductDto = {
        name: 'Product 2',
        description: 'Description 2',
        price: 20.00,
        companyId: 2,
      };

      const result1 = service.create(createProductDto1);
      const result2 = service.create(createProductDto2);

      expect(result1.id).toBe(1);
      expect(result2.id).toBe(2);
    });
  });

  describe('findAll', () => {
    it('should return an empty array when no products exist', () => {
      const result = service.findAll();
      expect(result).toEqual([]);
    });

    it('should return all products', () => {
      const createProductDto1: CreateProductDto = {
        name: 'Product 1',
        description: 'Description 1',
        price: 10.00,
        companyId: 1,
      };

      const createProductDto2: CreateProductDto = {
        name: 'Product 2',
        description: 'Description 2',
        price: 20.00,
        companyId: 2,
      };

      service.create(createProductDto1);
      service.create(createProductDto2);

      const result = service.findAll();
      expect(result).toHaveLength(2);
    });
  });

  describe('findOne', () => {
    it('should return a product by id', () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        companyId: 1,
      };

      const createdProduct = service.create(createProductDto);
      const result = service.findOne(createdProduct.id);

      expect(result).toEqual(createdProduct);
    });

    it('should return undefined for non-existent id', () => {
      const result = service.findOne(999);
      expect(result).toBeUndefined();
    });
  });

  describe('update', () => {
    it('should update an existing product', () => {
      const createProductDto: CreateProductDto = {
        name: 'Original Product',
        description: 'Original Description',
        price: 50.00,
        companyId: 1,
      };

      const createdProduct = service.create(createProductDto);

      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
        price: 75.00,
      };

      const result = service.update(createdProduct.id, updateProductDto);

      expect(result).toEqual({
        id: createdProduct.id,
        name: 'Updated Product',
        description: 'Original Description',
        price: 75.00,
        companyId: 1,
      });
    });

    it('should return null for non-existent product', () => {
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
      };

      const result = service.update(999, updateProductDto);
      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should remove an existing product', () => {
      const createProductDto: CreateProductDto = {
        name: 'Product to Remove',
        description: 'Description',
        price: 30.00,
        companyId: 1,
      };

      const createdProduct = service.create(createProductDto);
      expect(service.findAll()).toHaveLength(1);

      const result = service.remove(createdProduct.id);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(createdProduct);
      expect(service.findAll()).toHaveLength(0);
    });

    it('should return null for non-existent product', () => {
      const result = service.remove(999);
      expect(result).toBeNull();
    });
  });
});
