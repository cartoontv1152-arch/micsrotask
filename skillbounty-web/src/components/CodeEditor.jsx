import { useState, useEffect } from 'react'
import { Code, Play, Download, Upload } from 'lucide-react'

const languages = [
  { value: 'javascript', label: 'JavaScript', extension: 'js' },
  { value: 'python', label: 'Python', extension: 'py' },
  { value: 'java', label: 'Java', extension: 'java' },
  { value: 'cpp', label: 'C++', extension: 'cpp' },
  { value: 'rust', label: 'Rust', extension: 'rs' },
  { value: 'go', label: 'Go', extension: 'go' },
  { value: 'typescript', label: 'TypeScript', extension: 'ts' },
  { value: 'solidity', label: 'Solidity', extension: 'sol' },
]

const defaultCode = {
  javascript: `// Write your JavaScript code here
function solution() {
    // Your code
    return result;
}`,
  python: `# Write your Python code here
def solution():
    # Your code
    return result`,
  java: `// Write your Java code here
public class Solution {
    public static void main(String[] args) {
        // Your code
    }
}`,
  cpp: `// Write your C++ code here
#include <iostream>
using namespace std;

int main() {
    // Your code
    return 0;
}`,
  rust: `// Write your Rust code here
fn main() {
    // Your code
}`,
  go: `// Write your Go code here
package main

import "fmt"

func main() {
    // Your code
}`,
  typescript: `// Write your TypeScript code here
function solution(): any {
    // Your code
    return result;
}`,
  solidity: `// Write your Solidity code here
pragma solidity ^0.8.0;

contract Solution {
    // Your code
}`,
}

export default function CodeEditor({ value = '', onChange, onSubmit }) {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript')
  const [code, setCode] = useState(value || defaultCode[selectedLanguage])
  const [fileName, setFileName] = useState('')
  
  // Update code when value prop changes
  useEffect(() => {
    if (value) {
      setCode(value)
    }
  }, [value])

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang)
    const newCode = defaultCode[lang] || ''
    setCode(newCode)
    if (onChange) onChange(newCode)
  }
  
  const handleCodeChange = (newCode) => {
    setCode(newCode)
    if (onChange) onChange(newCode)
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setCode(event.target.result)
        setFileName(file.name)
      }
      reader.readAsText(file)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName || `code.${languages.find(l => l.value === selectedLanguage)?.extension || 'txt'}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between bg-white/10 backdrop-blur-lg rounded-lg p-3 border border-white/20">
        <div className="flex items-center gap-3">
          <Code className="w-5 h-5 text-blue-400" />
          <select
            value={selectedLanguage}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value} className="bg-gray-800">
                {lang.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white cursor-pointer hover:bg-white/20 transition-all flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Upload
            <input
              type="file"
              accept=".js,.py,.java,.cpp,.rs,.go,.ts,.sol"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          {onSubmit && (
            <button
              onClick={() => onSubmit(code, selectedLanguage, fileName)}
              className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg hover:from-green-500 hover:to-emerald-600 transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Submit Code
            </button>
          )}
        </div>
      </div>

      {/* Code Editor */}
      <div className="bg-gray-900 rounded-lg border border-white/20 overflow-hidden">
        <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-white/60 text-sm font-mono">
            {fileName || `code.${languages.find(l => l.value === selectedLanguage)?.extension || 'txt'}`}
          </span>
        </div>
        <textarea
          value={code}
          onChange={(e) => handleCodeChange(e.target.value)}
          className="w-full h-96 p-4 bg-gray-900 text-green-400 font-mono text-sm focus:outline-none resize-none"
          style={{ fontFamily: 'Monaco, Menlo, "Courier New", monospace' }}
          spellCheck={false}
        />
      </div>

      {/* Line Numbers Info */}
      <div className="text-white/60 text-sm">
        Lines: {code.split('\n').length} | Characters: {code.length}
      </div>
    </div>
  )
}

