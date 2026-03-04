/**
 * Utility functions for password strength and cracking time estimation.
 */

export interface PasswordScore {
  score: number; // 0 to 4
  hasNumber: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasSpecial: boolean;
  length: number;
}

export function calculateScore(password: string): PasswordScore {
  let score = 0;
  const hasNumber = /[0-9]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const length = password.length;

  if (length >= 8) score++;
  if (length >= 12) score++;
  if (hasNumber) score++;
  if (hasUpper && hasLower) score++;
  if (hasSpecial) score++;

  // Normalize score to 0-4
  const finalScore = Math.min(4, Math.floor((score / 5) * 4));

  return {
    score: finalScore,
    hasNumber,
    hasUpper,
    hasLower,
    hasSpecial,
    length
  };
}

export function estimateCrackingTime(password: string): string {
  if (!password) return "0 segundos";

  const length = password.length;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  // Determine character set category
  let category = 0; // 0: Numbers only, 1: Lower, 2: L+U, 3: L+U+N, 4: L+U+N+S
  
  if (hasSpecial) category = 4;
  else if (hasNumber && hasUpper && hasLower) category = 3;
  else if (hasUpper && hasLower) category = 2;
  else if (hasLower) category = 1;
  else if (hasNumber) category = 0;
  else category = 1; // Default to lower if only upper or something else weird

  // Table mapping based on the provided image
  // Rows: Length (4 to 18), Columns: Category (0 to 4)
  const table: Record<number, string[]> = {
    4: ["Imediatamente", "Imediatamente", "Imediatamente", "Imediatamente", "Imediatamente"],
    5: ["Imediatamente", "Imediatamente", "Imediatamente", "Imediatamente", "Imediatamente"],
    6: ["Imediatamente", "Imediatamente", "Imediatamente", "1 segundo", "5 segundos"],
    7: ["Imediatamente", "Imediatamente", "25 segundos", "1 minuto", "6 minutos"],
    8: ["Imediatamente", "5 segundos", "22 minutos", "1 hora", "8 horas"],
    9: ["Imediatamente", "2 minutos", "19 horas", "3 dias", "3 semanas"],
    10: ["Imediatamente", "58 minutos", "1 mês", "7 meses", "5 anos"],
    11: ["2 segundos", "1 dia", "5 anos", "41 anos", "400 anos"],
    12: ["25 segundos", "3 semanas", "300 anos", "2k anos", "34k anos"],
    13: ["4 minutos", "1 ano", "16k anos", "100k anos", "2m de anos"],
    14: ["41 minutos", "51 anos", "800k anos", "9m de anos", "200m de anos"],
    15: ["6 horas", "1k anos", "43m de anos", "600m de anos", "15 bi de anos"],
    16: ["2 dias", "34k anos", "2 bi de anos", "37 bi de anos", "1 tri de anos"],
    17: ["4 semanas", "800k anos", "100 bi de anos", "2 tri de anos", "93 tri de anos"],
    18: ["9 meses", "23m de anos", "100 tri de anos", "100 tri de anos", "7.10⁴⁸ anos"],
  };

  if (length < 4) return "Imediatamente";
  if (length > 18) {
    const base = table[18][category];
    return `Mais de ${base}`;
  }

  return table[length][category];
}

export const passwordTips = [
  "Use pelo menos 12 caracteres. Quanto mais longa, melhor!",
  "Misture letras maiúsculas (A) e minúsculas (a).",
  "Adicione números (0-9) para confundir os robôs.",
  "Use símbolos especiais como !, @, # ou $.",
  "Não use seu nome, data de nascimento ou '123456'.",
  "Pense em uma frase secreta que só você conhece!",
];
