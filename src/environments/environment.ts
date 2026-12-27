export const environment = {
  production: true,
  auth: {
    enabled: false,
    issuer: '',
    clientId: '',
    redirectUri: '',
    postLogoutRedirectUri: '',
    scope: 'openid profile email',
  },
} as const;
