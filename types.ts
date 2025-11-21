export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface WebhookResponse {
  output?: string;
  text?: string;
  response?: string;
  [key: string]: any;
}

export enum ConnectionStatus {
  IDLE = 'IDLE',
  SENDING = 'SENDING',
  RECEIVING = 'RECEIVING',
  ERROR = 'ERROR',
}