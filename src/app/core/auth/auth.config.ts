import { InjectionToken } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface OidcConfig {
  readonly enabled: boolean;
  readonly issuer: string;
  readonly clientId: string;
  readonly redirectUri: string;
  readonly postLogoutRedirectUri: string;
  readonly scope: string;
}

export const AUTH_CONFIG = new InjectionToken<OidcConfig>('AUTH_CONFIG', {
  providedIn: 'root',
  factory: () => environment.auth,
});
