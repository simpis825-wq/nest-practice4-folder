import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Product } from "./entities/product.entity";

@Injectable()
export class ProductService {

constructor(
  @InjectRepository(Product) private repo: Repository<Product>
) {}  

//create
create(product:Product){
  return this.repo.save(product); 
}

//Read ALL
findAll(){
  return this.repo.find();
}

//Read By Id
findById(id:number){
  return this.repo.findOneBy({id});
}

//update
findByIdAndUpdate(id:number, product:Product){
  const result = this.repo.update({id}, product); // only update won't return the object but we can return the updated product by using findOneBy method  
  return this.repo.findOneBy({id});//return updated product
}

// delete
delete(id:number){
  return this.repo.delete({id});   
}
}
