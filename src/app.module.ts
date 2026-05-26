import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'testdb',
    autoLoadEntities: true,
    synchronize: true, // this will auto create tables 
  }), ProductModule,   
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
