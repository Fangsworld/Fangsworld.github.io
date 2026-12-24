import translations from './en.json';

const messages: Record<string, string> = translations;

export function englishText(text: string): string {
  return Object.hasOwn(messages, text) ? messages[text] : text;
}
