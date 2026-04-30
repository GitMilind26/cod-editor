import { useMemo, useState } from 'react';

const languages = [
  {
    id: 'javascript',
    name: 'JavaScript',
    extension: '.js',
    icon: '🟨',
    starter: `// JavaScript example\nconsole.log('Hello from JavaScript!');\n`,
  },
  {
    id: 'python',
    name: 'Python',
    extension: '.py',
    icon: '🐍',
    starter: `# Python example\nprint('Hello from Python!')\n`,
  },
  {
    id: 'java',
    name: 'Java',
    extension: '.java',
    icon: '☕',
    starter: `// Java example\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello from Java!\");\n  }\n}\n`,
  },
  {
    id: 'cpp',
    name: 'C++',
    extension: '.cpp',
    icon: '💠',
    starter: `// C++ example\n#include <iostream>\n\nint main() {\n  std::cout << \"Hello from C++!\" << std::endl;\n  return 0;\n}\n`,
  },
];

function App() {
  const [selectedLanguageId, setSelectedLanguageId] = useState('javascript');
  const [code, setCode] = useState(languages[0].starter);
  const [output, setOutput] = useState('Click Run Code to execute.');
  const [isRunning, setIsRunning] = useState(false);

  const selectedLanguage = useMemo(
    () => languages.find((language) => language.id === selectedLanguageId) || languages[0],
    [selectedLanguageId]
  );

  const handleLanguageChange = (languageId) => {
    const language = languages.find((item) => item.id === languageId);
    if (!language) return;
    setSelectedLanguageId(languageId);
    setCode(language.starter);
    setOutput(`Language switched to ${language.name}. Ready to run.`);
  };

  const handleRun = () => {
    setIsRunning(true);
    setOutput('Running...');

    setTimeout(() => {
      const normalized = code.replace(/\r\n/g, '\n');
      let result = '';

      if (selectedLanguage.id === 'javascript') {
        const matches = normalized.match(/console\.log\(([^)]*)\)/g);
        result = matches
          ? matches.map((match) => match.replace(/console\.log\(|\);?/g, '').replace(/['\"]+/g, '')).join('\n')
          : 'JavaScript code compiled successfully. No output captured.';
      } else if (selectedLanguage.id === 'python') {
        const matches = normalized.match(/print\(([^)]*)\)/g);
        result = matches
          ? matches.map((match) => match.replace(/print\(|\);?/g, '').replace(/['\"]+/g, '')).join('\n')
          : 'Python code executed. No print output found.';
      } else if (selectedLanguage.id === 'java') {
        const matches = normalized.match(/System\.out\.println\(([^)]*)\)/g);
        result = matches
          ? matches.map((match) => match.replace(/System\.out\.println\(|\);?/g, '').replace(/['\"]+/g, '')).join('\n')
          : 'Java code compiled successfully. No standard output captured.';
      } else if (selectedLanguage.id === 'cpp') {
        const matches = normalized.match(/std::cout\s*<<([^;]*)/g);
        result = matches
          ? matches.map((match) => match.replace(/std::cout\s*<</g, '').replace(/['\"]+|<<\s*std::endl/g, '').trim()).join('\n')
          : 'C++ compiled successfully. No output found.';
      }

      setOutput(result);
      setIsRunning(false);
    }, 700);
  };

  return (
    <div className="page-shell">
      <header className="simple-header">
        <div>
          <p className="eyebrow">Online compiler</p>
          <h1>Write code and run it in the editor.</h1>
        </div>
      </header>

      <section className="ide-section">
        <div className="ide-mockup-card">
          <div className="ide-card-header">
            <div>
              <span className="status-pill status-active">Live workspace</span>
              <h2>Compiler workspace</h2>
            </div>
            <button type="button" className="button-primary" onClick={handleRun} disabled={isRunning}>
              {isRunning ? 'Running...' : 'Run code'}
            </button>
          </div>

          <div className="ide-grid">
            <aside className="language-panel">
              <p className="panel-title">Languages</p>
              <div className="language-list">
                {languages.map((language) => (
                  <button
                    key={language.id}
                    type="button"
                    className={`language-button ${language.id === selectedLanguageId ? 'active' : ''}`}
                    onClick={() => handleLanguageChange(language.id)}
                  >
                    <span className="language-logo">{language.icon}</span>
                    <div>
                      <strong>{language.name}</strong>
                      <small>{language.extension}</small>
                    </div>
                  </button>
                ))}
              </div>
            </aside>

            <div className="editor-content">
              <div className="editor-panel">
                <div className="panel-header">
                  <span>Code editor</span>
                  <span className="code-badge">{selectedLanguage.extension}</span>
                </div>
                <textarea
                  className="code-editor"
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  spellCheck="false"
                />
              </div>

              <div className="output-panel">
                <div className="panel-header">
                  <span>Output</span>
                </div>
                <pre className="output-area">{output}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
