export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  promoCode: string;
  promoUsed: boolean;
  createdAt: string;
}

export type PublicUser = Omit<User, 'passwordHash' | 'salt'>;
