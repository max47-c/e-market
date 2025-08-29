import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from '../../db';
import { products } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  async findAll(page: number = 1, limit: number = 10) {
    const offset = (page - 1) * limit;
    
    try {
      const allProducts = await db.select().from(products).limit(limit).offset(offset);
      const totalCount = await db.select().from(products);
      
      return {
        data: allProducts,
        pagination: {
          page,
          limit,
          total: totalCount.length,
          totalPages: Math.ceil(totalCount.length / limit),
        },
      };
    } catch (error) {
      throw new Error('Failed to fetch products');
    }
  }

  async findOne(id: number) {
    try {
      const product = await db.select().from(products).where(eq(products.id, id));
      
      if (!product.length) {
        throw new NotFoundException(`Product with ID ${id} not found`);
      }
      
      return product[0];
    } catch (error) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
  }

  async create(createProductDto: CreateProductDto) {
    try {
      const newProduct = await db.insert(products).values(createProductDto).returning();
      return newProduct[0];
    } catch (error) {
      throw new Error('Failed to create product');
    }
  }
}