import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

export interface CreateDeclarationRequest {
  month: number;
  year: number;
}

@Injectable({ providedIn: 'root' })
export class DeclarationService {
  private readonly apiUrl = environment.apiUrl;
  readonly defaultCompanyId = 1;
  readonly defaultDeclarationId = 2;

  constructor(private http: HttpClient) {}

  createDeclaration(payload: CreateDeclarationRequest, companyId: number = this.defaultCompanyId): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/api/companies/${companyId}/declarations`,
      payload
    );
  }

  prefillFromBank(
    declarationId: number = this.defaultDeclarationId,
    companyId: number = this.defaultCompanyId
  ): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/api/companies/${companyId}/declarations/${declarationId}/prefill-from-bank`,
      {}
    );
  }
}
