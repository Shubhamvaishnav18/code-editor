export class AutoFixEngine {
  static fixCode(code: string): string {
    if (!code.trim()) return code;

    let fixed = code;
    
    // Rule 1: Add missing semicolons
    fixed = this.addMissingSemicolons(fixed);
    
    // Rule 2: Fix indentation (2 spaces)
    fixed = this.fixIndentation(fixed);
    
    // Rule 3: Remove trailing & excessive spaces
    fixed = this.removeExtraSpaces(fixed);
    
    // Rule 4: Fix common bracket/punctuation mistakes
    fixed = this.fixBrackets(fixed);
    
    return fixed;
  }

  private static addMissingSemicolons(code: string): string {
    const lines = code.split('\n');
    const fixedLines = lines.map(line => {
      const trimmed = line.trim();
      
      // Don't add semicolons after control structures or function declarations
      if (
        trimmed.endsWith('{') ||
        trimmed.endsWith('}') ||
        trimmed.startsWith('function') ||
        trimmed.startsWith('if') ||
        trimmed.startsWith('for') ||
        trimmed.startsWith('while') ||
        trimmed.startsWith('switch') ||
        trimmed.startsWith('class') ||
        trimmed.endsWith(',') ||
        trimmed.includes('=>') ||
        trimmed.endsWith('=>')
      ) {
        return line;
      }
      
      // Don't add if already has semicolon or is empty
      if (trimmed.endsWith(';') || trimmed === '') {
        return line;
      }
      
      // Add semicolon at end of statement
      if (
        trimmed.startsWith('const ') ||
        trimmed.startsWith('let ') ||
        trimmed.startsWith('var ') ||
        trimmed.startsWith('return ') ||
        trimmed.startsWith('console.') ||
        trimmed.includes(' = ') ||
        trimmed.includes('+=') ||
        trimmed.includes('-=') ||
        trimmed.includes('*=') ||
        trimmed.includes('/=')
      ) {
        return line.replace(/([^;])$/, '$1;');
      }
      
      return line;
    });
    
    return fixedLines.join('\n');
  }

  private static fixIndentation(code: string): string {
    const lines = code.split('\n');
    let indentLevel = 0;
    const fixedLines: string[] = [];
    
    for (let line of lines) {
      const trimmed = line.trim();
      
      // Decrease indent before lines that close blocks
      if (trimmed.startsWith('}') || trimmed.startsWith('})') || trimmed.startsWith('};')) {
        indentLevel = Math.max(0, indentLevel - 1);
      }
      
      // Add indentation
      const indentation = '  '.repeat(indentLevel);
      fixedLines.push(indentation + trimmed);
      
      // Increase indent after lines that open blocks
      if (trimmed.endsWith('{') || trimmed.includes('{') && !trimmed.includes('}')) {
        indentLevel++;
      }
    }
    
    return fixedLines.join('\n');
  }

  private static removeExtraSpaces(code: string): string {
    const lines = code.split('\n');
    const fixedLines = lines.map(line => {
      // Remove trailing spaces
      let fixed = line.replace(/\s+$/, '');
      // Remove multiple spaces (keep single spaces)
      fixed = fixed.replace(/\s\s+/g, ' ');
      // Fix spaces around operators
      fixed = fixed.replace(/\s*=\s*/g, ' = ');
      fixed = fixed.replace(/\s*\+\s*/g, ' + ');
      fixed = fixed.replace(/\s*-\s*/g, ' - ');
      fixed = fixed.replace(/\s*\*\s*/g, ' * ');
      fixed = fixed.replace(/\s*\/\s*/g, ' / ');
      fixed = fixed.replace(/\s*,\s*/g, ', ');
      fixed = fixed.replace(/\s*;\s*/g, '; ');
      return fixed;
    });
    
    return fixedLines.join('\n');
  }

  private static fixBrackets(code: string): string {
    let fixed = code;
    
    // Replace incorrect bracket characters
    fixed = fixed.replace(/[❴❵]/g, match => match === '❴' ? '{' : '}');
    fixed = fixed.replace(/[［］]/g, match => match === '［' ? '[' : ']');
    fixed = fixed.replace(/[（）]/g, match => match === '（' ? '(' : ')');
    
    // Fix common patterns
    fixed = fixed.replace(/\(\)}/g, '() }');
    fixed = fixed.replace(/}\)}/g, '} }');
    fixed = fixed.replace(/{}/g, '{ }');
    
    return fixed;
  }
}