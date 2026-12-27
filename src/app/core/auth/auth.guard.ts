import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Guard preparado para rotas futuras que exigirem login.
 * Não use em rotas públicas. Com o SSO desligado ele bloqueia a rota,
 * em vez de fingir uma autenticação que ainda não existe.
 */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isEnabled && auth.isAuthenticated();
};
