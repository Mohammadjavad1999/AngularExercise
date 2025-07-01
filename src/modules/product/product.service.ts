import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Observable } from "rxjs";
import { GetProductByIdDto, GetProductListDto, InsertProductDto, UpdateProductDto } from "./dto/product.dto";
import Response  from "../shared/baseModel";

@Injectable({
    providedIn: 'root',

})
export class ProductService {

    constructor(private http: HttpClient) {

    }
    
    getProducts(page: number = 1, size: number = 10): Observable<Response<GetProductListDto>> {
        return this.http.get<Response<GetProductListDto>>('/products/list', {
            params: { page, size }
        });
    }

    getProductById(id:number): Observable<Response<GetProductByIdDto>> {
        return this.http.get<Response<GetProductByIdDto>>(`/products/${id}`);
    }

    updateProduct(data:UpdateProductDto): Observable<Response<GetProductByIdDto>> {
        return this.http.post<Response<GetProductByIdDto>>("/products/update",data)
    }


} 