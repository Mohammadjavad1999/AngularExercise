import { Product } from "../model/product.model";


export interface GetProductListDto {
    data: Array<Product>;
    page: number;
    total: number;

}

export interface GetProductByIdDto {
    id: number;
    title: string;
    price: string;
    image: Blob;
    description: string;
    
}

export interface InsertProductDto {
    title: string;
    price: number;
    image: string;
    description: string;
}

export interface UpdateProductDto {
    id: number;
    title: string;
    price: string;
    image: Blob;
    description: string;
}