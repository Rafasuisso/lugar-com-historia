import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Interceptor reservado para anexar o access token às chamadas da API
 * quando o SSO e o backend existirem. Por enquanto é uma passagem
 * transparente: nenhum token falso é criado ou enviado.
 */
export const authInterceptor: HttpInterceptorFn = (request, next) => next(request);
