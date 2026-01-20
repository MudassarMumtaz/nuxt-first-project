// Example Of Global States
export const useColor = () => useState<string>('color', () => 'pink');
export const useCounter = () => useState<string>('counter', () => 0);