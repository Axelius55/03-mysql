import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { StockDto } from './dto/stock.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get('deleted')
  findDeleted() {
    return this.productsService.findDeleted();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }

  @Patch('restore/:id')
  restoreProduct(@Param('id') id: string){
    return this.productsService.restore(id);

  }

  @Patch('stock/:id')
  updateStock(@Param('id') id: string, @Body() stockDto: StockDto) {
    return this.productsService.updateStock(id, stockDto);
  }


  @Patch('incrementStock/:id')
  incrementStock(@Param('id')id: string, @Body() stockDto: StockDto){
    return this.productsService.incrementStock(id, stockDto);
  }

  @Patch('decrementStock/:id')
  decrementStock(@Param('id')id: string, @Body() stockDto: StockDto){
    return this.productsService.decrementStock(id, stockDto);
  }

}
