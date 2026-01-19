import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import {
  IsNull,
  Repository,
} from 'typeorm';
import { ClientService } from 'src/client/client.service';
import { ProductsService } from 'src/products/products.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Product } from 'src/products/entities/product.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly clientService: ClientService,
    private readonly productService: ProductsService,
  ) {}

  async createOrder(createOrderDto: CreateOrderDto) {
    const clientExist = await this.clientService.findClientWithEmail(
      createOrderDto.clientEmail,
    );

    const products: Product[] = [];

    for (const p of createOrderDto.products) {
      const product = await this.productService.findOne(p.productId);
      products.push(product);
    }

    const order = this.orderRepository.create({
      client: clientExist,
      products: products,
    });

    return this.orderRepository.save(order);
  }

  async getOrderById(id: string) {
    const order = await this.orderRepository.findOne({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException(`Order with id ${id} not found`);
    }

    return order;
  }

  async getAllOrders() {
    return this.orderRepository.find();
  }

  async getPendingsOrders() {
    return this.orderRepository.find({
      where: { confirmAt: IsNull() },
    });
  }

  async getConfirmedOrders(start?: Date, end?: Date) {
    //SELECT * FROM orders order
    const query = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.client', 'client') // LEFT JOIN client client ON client.id = order.clientId
      .leftJoinAndSelect('order.products', 'product') // LEFT JOIN order_products product ON product.orderId = order.id
      .where('order.confirmAt IS NOT NULL') // WHERE order.confirmAt IS NOT NULL, ordenes confirmadas
      .orderBy('order.confirmAt', 'DESC'); // ORDER BY order.confirmAt DESC, las mas recientes primero

    if (start instanceof Date && !isNaN(start.getTime())) {
      // AND order.confirmAt >= '2026-01-01'
      query.andWhere('order.confirmAt >= :start', { start });
    }

    if (end instanceof Date && !isNaN(end.getTime())) {
      const endOfDay = new Date(end);
      // 23:59:59.999
      endOfDay.setHours(23, 59, 59, 999);

      // AND order.confirmAt <= '2026-01-09 23:59:59.999'
      query.andWhere('order.confirmAt <= :end', { end: endOfDay });
    }

    return query.getMany();
  }

  async confirmOrder(id: string) {
    const result = await this.orderRepository.update(
      { id, confirmAt: IsNull() },
      { confirmAt: new Date() },
    );

    if (result.affected === 0) {
      throw new ConflictException(`Order with id: ${id} is already confirmed`);
    }

    return this.getOrderById(id);
  }

  async getOrderByIdClient(id: string){
    return this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.client', 'client') 
      .leftJoinAndSelect('order.products', 'product')
      .where('client.id = :id', {id})
      .orderBy('order.confirmAt', 'DESC')
      .getMany();
  }

}

//await new Promise(r => setTimeout(r, 3000));