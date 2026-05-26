import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('proProduct')
export class ProductController {
  constructor(private service: ProductService) {}

  @Post()
  create(@Body() product:any) {
    return this.service.create(product);
  }

  @Get()
  findAll(){
    return this.service.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: number) {
    return this.service.findById(id);
  } 

  @Patch(':id')
  findByIdAndUpdate(@Param('id') id: number, @Body() product:any) {
    return this.service.findByIdAndUpdate(id, product);
  }

  @Delete(':id')
  delete(@Param('id') id:number){
    return this. service.delete(id);
  }
}
