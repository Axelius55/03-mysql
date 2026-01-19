import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { IsNull, Not, Repository } from 'typeorm';
import { StockDto } from './dto/stock.dto';

@Injectable()
export class ProductsService {

  private Max_Stock = 1000;
  private Min_Stock = 0;

  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  create(createProductDto: CreateProductDto) {
    return this.productRepository.save(createProductDto);
  }

  async findAll() {
    const products = await this.productRepository.find();
    if (products.length === 0) {
      throw new NotFoundException('No products found');
    }
    return products;
  }

  async findOne(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  findDeleted() {
    return this.productRepository.find({
      withDeleted: true,
      where: {
        deleted: Not(IsNull()),
      },
    });
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    return this.productRepository.update(id, updateProductDto);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    return this.productRepository.softRemove(product);
  }

  async restore(id: string) {
    const result = await this.productRepository.restore(id);

    if (result.affected === 0) {
      throw new NotFoundException(
        'Producto no encontrado o no estaba eliminado',
      );
    }

    return {
      message: 'Producto restaurado correctamente',
    };
  }

 async updateStock(id: string, stockDto: StockDto){
    const stock = await this.findOne(id);
    stock.stock = stockDto.stock;
    return this.productRepository.save(stock);
  }


  async incrementStock(id: string, stockDto: StockDto){
    const stock = await this.findOne(id);

    if(stock.stock + stockDto.stock > this.Max_Stock){
      stock.stock = 1000;
    }else{
      stock.stock += stockDto.stock
    }
    return this.productRepository.save(stock);

  }

  async decrementStock(id: string, stockDto: StockDto){
    const stock = await this.findOne(id);

    if(stock.stock - stockDto.stock < this.Min_Stock){
      stock.stock = 0;
    }else{
      stock.stock -= stockDto.stock
    }
    return this.productRepository.save(stock);
  }

}
