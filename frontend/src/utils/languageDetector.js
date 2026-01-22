/**
 * Simple language detection based on code patterns
 */
export function detectLanguage(code) {
  const trimmedCode = code.trim();
  
  // HTML
  if (trimmedCode.match(/^<!DOCTYPE html>/i) || trimmedCode.match(/^<html/i)) {
    return 'html';
  }
  
  // XML
  if (trimmedCode.match(/^<\?xml/i)) {
    return 'xml';
  }
  
  // JSON
  if (trimmedCode.match(/^\{[\s\S]*\}$/) || trimmedCode.match(/^\[[\s\S]*\]$/)) {
    try {
      JSON.parse(code);
      return 'json';
    } catch (e) {
      // Not valid JSON
    }
  }
  
  // Python
  if (trimmedCode.match(/^(def |class |import |from .+ import|if __name__)/m)) {
    return 'python';
  }
  
  // JavaScript/TypeScript
  if (trimmedCode.match(/^(function |const |let |var |import |export |class )/m)) {
    if (trimmedCode.includes(': ') && trimmedCode.match(/:\s*(string|number|boolean|any)/)) {
      return 'typescript';
    }
    return 'javascript';
  }
  
  // Java
  if (trimmedCode.match(/^(public |private |protected )?(class|interface|enum)/m)) {
    return 'java';
  }
  
  // C#
  if (trimmedCode.match(/^(namespace |using |public class)/m)) {
    return 'csharp';
  }
  
  // Go
  if (trimmedCode.match(/^package |func /m)) {
    return 'go';
  }
  
  // Rust
  if (trimmedCode.match(/^(fn |use |mod |pub )/m)) {
    return 'rust';
  }
  
  // PHP
  if (trimmedCode.match(/^<\?php/i)) {
    return 'php';
  }
  
  // Ruby
  if (trimmedCode.match(/^(def |class |module |require)/m)) {
    return 'ruby';
  }
  
  // SQL
  if (trimmedCode.match(/^(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP)/im)) {
    return 'sql';
  }
  
  // Bash/Shell
  if (trimmedCode.match(/^#!/) || trimmedCode.match(/^(export |echo |cd |mkdir)/m)) {
    return 'bash';
  }
  
  // CSS
  if (trimmedCode.match(/^\s*[.#]?[\w-]+\s*\{/m)) {
    return 'css';
  }
  
  // Markdown
  if (trimmedCode.match(/^#+\s+/) || trimmedCode.match(/^\*\*|^__/)) {
    return 'markdown';
  }
  
  // Dockerfile
  if (trimmedCode.match(/^FROM /m)) {
    return 'dockerfile';
  }
  
  return 'plaintext';
}
