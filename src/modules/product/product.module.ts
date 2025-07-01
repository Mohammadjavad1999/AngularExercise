import { NgModule } from "@angular/core";
import { BaseUrlInterceptor } from "../shared/baseUrl.Interceptor";
import { HTTP_INTERCEPTORS } from "@angular/common/http";

@NgModule({
    providers: [{
        provide: HTTP_INTERCEPTORS,
        useClass: BaseUrlInterceptor,
        multi: true
    }]
})
export class ProductModule {

}