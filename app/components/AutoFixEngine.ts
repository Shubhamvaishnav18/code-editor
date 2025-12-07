export class AutoFixEngine {
  static fixCode(code: string): string {
    if (!code.trim()) return code;

    let fixed = code;

    fixed = this.normalizeUnicodeBrackets(fixed);
    fixed = this.addSemicolonsSafely(fixed);
    fixed = this.cleanSpacesSafely(fixed);
    fixed = this.fixIndentation(fixed);

    return fixed;
  }

  private static normalizeUnicodeBrackets(code: string): string {
    return code
      .replace(/[❴]/g, "{")
      .replace(/[❵]/g, "}")
      .replace(/[（]/g, "(")
      .replace(/[）]/g, ")")
      .replace(/[［]/g, "[")
      .replace(/[］]/g, "]");
  }

  private static addSemicolonsSafely(code: string): string {
    return code
      .split("\n")
      .map((line) => {
        let trimmed = line.trim();

        if (!trimmed) return line; 
        if (trimmed.endsWith(";")) return line; 

        if (
          trimmed.endsWith("{") ||
          trimmed.endsWith("}") ||
          trimmed.startsWith("if") ||
          trimmed.startsWith("for") ||
          trimmed.startsWith("while") ||
          trimmed.startsWith("switch") ||
          trimmed.startsWith("function") ||
          trimmed.startsWith("class") ||
          trimmed.includes("=>") || 
          trimmed.endsWith(",")
        ) {
          return line;
        }

        if (
          /^(let|const|var)\s/.test(trimmed) ||
          trimmed.startsWith("return ") ||
          trimmed.startsWith("console.") ||
          /[^=]=[^=]/.test(trimmed) 
        ) {
          return line + ";";
        }

        return line;
      })
      .join("\n");
  }

  private static cleanSpacesSafely(code: string): string {
    return code
      .split("\n")
      .map((line) => {
        return line.replace(/\s+$/, "");
      })
      .join("\n");
  }

  private static fixIndentation(code: string): string {
    const lines = code.split("\n");
    const output: string[] = [];

    let indent = 0;

    for (let raw of lines) {
      const trimmed = raw.trim();

      if (trimmed.startsWith("}")) {
        indent = Math.max(indent - 1, 0);
      }

      output.push("  ".repeat(indent) + trimmed);

      if (trimmed.endsWith("{")) {
        indent++;
      }
    }

    return output.join("\n");
  }
}
