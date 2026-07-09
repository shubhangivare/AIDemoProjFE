import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LlmService {

  private baseUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  getResponse(model: string, prompt: string): Observable<string> {

    const encoded = encodeURIComponent(prompt);

    return this.http.get(
      `${this.baseUrl}/${model}/${encoded}`,
      {
        responseType: 'text'
      }
    );

  }

}