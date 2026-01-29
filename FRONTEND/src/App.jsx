import './App.css'; 
import "prismjs/themes/prism-tomorrow.css";
import Prism from "prismjs";
import Editor from 'react-simple-code-editor';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Markdown from 'react-markdown';
import LoadingScreen from './LoadingScreen';

function App() {
  const [language, setLanguage] = useState('javascript');
  const [fontSize, setFontSize] = useState(12);
  const [code, setCode] = useState(`function sum() {
  return 1 + 2;
}`);
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    import(`prismjs/components/prism-${language}.js`).then(() => Prism.highlightAll());
  }, [code, language]);


 async function reviewCode() {
    setReview('');
    setLoading(true);
    const codeEditorElement = document.querySelector('.code-editor');
    if (codeEditorElement) {
      codeEditorElement.classList.add('fade-out');
    }
    const currentCode = code;
    setTimeout(() => {
      setCode('');
      const codeEditorElement = document.querySelector('.code-editor');
      if (codeEditorElement) {
        codeEditorElement.classList.remove('fade-out');
      }
    }, 300);
  try {
    const response = await axios.get('http://localhost:3000/ai/get-review', {
      params: { code: currentCode }
    });
    console.log(response.data);
    setReview(response.data.review || response.data);
  } catch (error) {
    console.error('Error fetching review:', error);
    setReview(`Error: ${error.response?.data?.error || error.message}`);
  } finally {
    setLoading(false);
  }
}


  return (
    <main>
   <div className="toolbar">
        <label className="language-selector">
          Language:
          <select value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
          </select>
        </label>
        <label className="font-size-selector">
          Font Size:
          <input
            type="number"
            value={fontSize}
            min="10"
            max="24"
            onChange={e => setFontSize(Number(e.target.value))}
          />
        </label>
        
      </div>
      <div className='left'>
        <div className="code">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={code => {
              if (!code || !Prism.languages[language]) return code;
              return Prism.highlight(code, Prism.languages[language], language);
            }}            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
               fontSize: fontSize,
              border: "1px solid #abb2bf",
              borderRadius: "5px",
              height: "100%",
              width: "100%",
              color: '#abb2bf'
            }}
          />
        </div>

        <div className="review" onClick={reviewCode}>
          Review
        </div>
      </div>

     <div className="review right">
        
          {loading ? <LoadingScreen /> : review && (
            <div className="review-container">
              <Markdown>{review}</Markdown>
              <button
                  className={`copy-button${copied ? ' copied' : ''}`}
                  onClick={() => {
                    navigator.clipboard.writeText(review);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1000); // Reset after 1s
                  }}
                >
                  {copied ? "Copied!" : "Copy to Clipboard"}
              </button>
            </div>
          )}
        </div>
    </main>
  );
}

export default App;
