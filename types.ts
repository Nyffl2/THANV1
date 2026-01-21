
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export enum Gender {
  MALE = 'Maung',
  FEMALE = 'Thansin'
}
