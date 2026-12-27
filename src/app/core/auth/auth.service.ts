import { inject, Injectable, signal } from '@angular/core';
import { AUTH_CONFIG } from './auth.config';

export interface AuthUser {
  readonly subject: string;
  readonly name?: string;
  readonly email?: string;
}

/**
 * Ponto de integração do login futuro via SSO/OpenID Connect.
 *
 * Nesta fatia não há provedor escolhido nem login falso: `enabled` nasce
 * desligado nos environments. Quando o provedor for definido, a biblioteca
 * OIDC escolhida deve preencher `user` e implementar login/logout aqui,
 * sem espalhar detalhes do provedor pelas features.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly config = inject(AUTH_CONFIG);

  readonly user = signal<AuthUser | null>(null);
  readonly isEnabled = this.config.enabled;
  readonly isAuthenticated = () => this.user() !== null;

  login(): void {
    if (!this.config.enabled) {
      return;
    }
    throw new Error('SSO habilitado na configuração, mas o provedor OIDC ainda não foi integrado.');
  }

  logout(): void {
    this.user.set(null);
  }
}
