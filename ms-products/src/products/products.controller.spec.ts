import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

  const mockProductsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a product', () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        companyId: 1,
      };

      const expectedResult = {
        id: 1,
        ...createProductDto,
      };

      mockProductsService.create.mockReturnValue(expectedResult);

      const result = controller.create(createProductDto);

      expect(service.create).toHaveBeenCalledWith(createProductDto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return an array of products', () => {
      const expectedResult = [
        {
          id: 1,
          name: 'Product 1',
          description: 'Description 1',
          price: 10.00,
          companyId: 1,
        },
        {
          id: 2,
          name: 'Product 2',
          description: 'Description 2',
          price: 20.00,
          companyId: 2,
        },
      ];

      mockProductsService.findAll.mockReturnValue(expectedResult);

      const result = controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single product', () => {
      const productId = '1';
      const expectedResult = {
        id: 1,
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        companyId: 1,
      };

      mockProductsService.findOne.mockReturnValue(expectedResult);

      const result = controller.findOne(productId);

      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a product', () => {
      const productId = '1';
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
        price: 150.00,
      };

      const expectedResult = {
        id: 1,
        name: 'Updated Product',
        description: 'Original Description',
        price: 150.00,
        companyId: 1,
      };

      mockProductsService.update.mockReturnValue(expectedResult);

      const result = controller.update(productId, updateProductDto);

      expect(service.update).toHaveBeenCalledWith(1, updateProductDto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('remove', () => {
    it('should remove a product', () => {
      const productId = '1';
      const expectedResult = [
        {
          id: 1,
          name: 'Removed Product',
          description: 'Description',
          price: 50.00,
          companyId: 1,
        },
      ];

      mockProductsService.remove.mockReturnValue(expectedResult);

      const result = controller.remove(productId);

      expect(service.remove).toHaveBeenCalledWith(1);
      expect(result).toEqual(expectedResult);
    });
  });
});
