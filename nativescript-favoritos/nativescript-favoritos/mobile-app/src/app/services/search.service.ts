import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  search(query: string, category?: string): Observable<any> {
    const params: any = { query };
    if (category) { params.category = category; }
    return this.http.get(`${this.baseUrl}/items`, { params });
  }

  setBaseUrl(url: string) {
    this.baseUrl = url;
  }
}
