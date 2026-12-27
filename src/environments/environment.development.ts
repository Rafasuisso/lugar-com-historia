export const environment = {
  production: false,
  auth: {
    enabled: false,
    issuer: '',
    clientId: '',
    redirectUri: '',
    postLogoutRedirectUri: '',
    scope: 'openid profile email',
  },
} as const;
