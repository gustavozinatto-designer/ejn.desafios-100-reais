export interface Profile {
  userId: string;
  name: string;
  age?: number;
  instagram?: string;
  bio?: string;
  goals?: string;
  totalBalance: number;
  totalGains: number;
  lastActive: any;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  description: string;
  method: 'venda' | 'troca' | 'serviço' | 'outros';
  createdAt: any;
}

export interface RankingUser {
  userId: string;
  name: string;
  totalBalance: number;
  position?: number;
}
