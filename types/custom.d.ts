declare module '@google/genai';

declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY?: string;
  }
}
