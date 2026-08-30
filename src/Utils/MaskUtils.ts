export class MaskUtils {

    public static phone(value: string): string {
      const numbers = value.replace(/\D/g, '');
  
      if (numbers.length <= 11) {
        return numbers
          .replace(/^(\d{2})(\d)/, '($1) $2')
          .replace(/(\d{5})(\d)/, '$1-$2');
      }
  
      return numbers.slice(0, 11);
    }
  
  }