import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { ParseDatePipe } from 'src/pipes/parse-date.pipe';

@Controller('order')
export class OrderController {

    constructor(
        private readonly orderService: OrderService,
    ){}

    @Post()
    createOrder(@Body() createOrderDto: CreateOrderDto) {
        return this.orderService.createOrder(createOrderDto);
    }

    @Get()
    getAllOrders(){
        return this.orderService.getAllOrders();
    }

    @Get("/pending")
    getPendingOrders(){
        return this.orderService.getPendingsOrders();
    }

    @Get("/confirmed")
    getConfirmedOrders(@Query('start', ParseDatePipe) start: Date, @Query('end', ParseDatePipe) end: Date){
        console.log(start, end);
        return this.orderService.getConfirmedOrders(start, end);
    }

    @Get("/:id")
    getOrderById(@Param("id") id: string){
        return this.orderService.getOrderById(id);
    }
    @Get("/client/:idClient")
    getOrderByIdClient(@Param("idClient") id: string){
        return this.orderService.getOrderByIdClient(id);
    }

    @Patch("/confirm/:id")
    confirmOrder(@Param("id") id: string){
        return this.orderService.confirmOrder(id);
    }



}
