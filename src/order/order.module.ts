import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { ClientModule } from 'src/client/client.module';
import { ProductsModule } from 'src/products/products.module';


@Module({
  imports: [TypeOrmModule.forFeature([Order]), ClientModule, ProductsModule],
  controllers: [OrderController],
  providers: [OrderService]
})
export class OrderModule {}
