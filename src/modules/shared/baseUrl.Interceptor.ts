import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable, REQUEST } from "@angular/core";

import { Observable } from "rxjs";

@Injectable()
export class BaseUrlInterceptor implements HttpInterceptor {
    private baseUrl = "https://api.com/api";

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if(req.body)
        if (!req.url.startsWith("http")) {
            const apiReq = req.clone({
                url: `${this.baseUrl}/${req.url}`
            })
            return next.handle(apiReq)
        }
        return next.handle(req);
    }
}