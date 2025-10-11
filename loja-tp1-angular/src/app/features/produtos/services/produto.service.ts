import { Injectable, inject } from '@angular/core';
import { LoggerService } from '../../../core/services/logger/logger.service';
import { Produto, ProdutoMapper } from '../../../model/produto';
import { Observable, of, map, catchError, delay} from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private logger = inject(LoggerService);
  http = inject(HttpClient);

  listar(): Observable<Produto[]> {
    this.logger.info('[ProdutoService] - Listando produtos');
    return this.http.get<any[]>("https://fakestoreapi.com/products").pipe(
      map(lista => lista.map(json => ProdutoMapper.fromJson(json))),
      catchError(erro => of ([]))
    );
  }

  getById(id: number): Observable<Produto | undefined> {
    return of();
}
}