const caesarCipher = (str: string, shift: number): string => {
  return str
    .split('')
    .map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = char === char.toUpperCase();
        const base = isUpperCase ? 65 : 97;
        
        let shiftedCode = code - base + shift;
        
        if (shiftedCode >= 26) {
          shiftedCode = shiftedCode % 26;
        } else if (shiftedCode < 0) {
          shiftedCode = (shiftedCode % 26 + 26) % 26;
        }
        
        return String.fromCharCode(shiftedCode + base);
      }
      return char;
    })
    .join('');
};

export const encrypt = (text: string, shift: number): string => {
  return caesarCipher(text, shift);
};

export const decrypt = (text: string, shift: number): string => {
  return caesarCipher(text, -shift);
};
