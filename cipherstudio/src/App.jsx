import React, { useState, useEffect, useRef } from 'react'
import { Sandpack } from '@codesandbox/sandpack-react'

const DEFAULT_PROJECT = {
  files: {
    '/src/App.jsx': {
      code: `import React from 'react'

export default function App(){
  return (<div style={{padding:20}}>
    <h1>Hello from CipherStudio</h1>
    <p>Edit this file to change the preview.</p>
  </div>)
}`
    },
    '/src/index.jsx': {
      code: `import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')).render(<App />)`
    },
    '/index.html': {
      code: `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sandbox</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`
    }
  },
  entry: '/src/index.jsx'
}

export default function App(){
  const [project, setProject] = useState(DEFAULT_PROJECT)
  const [projectId, setProjectId] = useState('')
  const [filesList, setFilesList] = useState(Object.keys(DEFAULT_PROJECT.files))
  const [selectedFile, setSelectedFile] = useState(filesList[0])
  const [code, setCode] = useState(project.files[selectedFile].code)
  const [themeMode, setThemeMode] = useState('dark')
  const [autosave, setAutosave] = useState(false)
  const autosaveRef = useRef(null)

  useEffect(()=>{
    setFilesList(Object.keys(project.files))
    if(!project.files[selectedFile]){
      const first = Object.keys(project.files)[0]
      setSelectedFile(first)
      setCode(project.files[first].code)
    }
  },[project])

  useEffect(()=>{
    if(autosave){
      autosaveRef.current = setInterval(()=>{
        if(project){
          const id = projectId || `project_${Date.now()}`
          localStorage.setItem(id, JSON.stringify(project))
          setProjectId(id)
        }
      }, 3000)
    }else{
      clearInterval(autosaveRef.current)
    }
    return ()=> clearInterval(autosaveRef.current)
  },[autosave, project, projectId])

  function createFile(){
    const name = prompt('New file path (eg /src/Component.jsx)')
    if(!name) return
    setProject(p=>({
      ...p,
      files: {
        ...p.files,
        [name]: { code: `import React from 'react'\n\nexport default function Component(){\n  return <div>New file ${name}</div>\n}` }
      }
    }))
  }

  function deleteFile(path){
    if(!confirm('Delete '+path+'?')) return
    setProject(p=>{
      const files = {...p.files}
      delete files[path]
      return {...p, files}
    })
  }

  function saveProject(){
    // Try saving to backend, fall back to localStorage
    const id = projectId || `project_${Date.now()}`
    fetch('http://localhost:4000/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, project })
    }).then(r=>r.json()).then(res=>{
      if(res && res.ok){
        setProjectId(id)
        alert('Saved to server as '+id)
      }else{
        localStorage.setItem(id, JSON.stringify(project))
        setProjectId(id)
        alert('Saved locally as '+id)
      }
    }).catch(()=>{
      localStorage.setItem(id, JSON.stringify(project))
      setProjectId(id)
      alert('Saved locally as '+id)
    })
  }

  function loadProject(){
    const id = prompt('Enter projectId to load')
    if(!id) return
    fetch(`http://localhost:4000/api/projects/${id}`).then(r=>{
      if(r.status===200) return r.json()
      return r.text().then(()=>{ throw new Error('Not found on server') })
    }).then(payload=>{
      setProject(payload.project)
      setProjectId(id)
    }).catch(()=>{
      const data = localStorage.getItem(id)
      if(!data){ alert('Not found') ; return }
      setProject(JSON.parse(data))
      setProjectId(id)
    })
  }

  function updateCode(newCode){
    setCode(newCode)
    setProject(p=>({
      ...p,
      files: {
        ...p.files,
        [selectedFile]: { code: newCode }
      }
    }))
  }

  return (
    <div className="app">
      <div className="sidebar">
        <h2>CipherStudio</h2>
        <div className="files">
          <button onClick={createFile}>+ New File</button>
          {filesList.map(f=> (
            <div key={f} className={`file ${f===selectedFile? 'sel':''}`}>
              <span onClick={()=>{ setSelectedFile(f); setCode(project.files[f].code)}}>{f}</span>
              <div style={{display:'flex',gap:6}}>
                <button onClick={()=>{
                  const name = prompt('Rename to', f)
                  if(!name) return
                  setProject(p=>{
                    const files = {...p.files}
                    files[name] = files[f]
                    delete files[f]
                    return {...p, files}
                  })
                }}>✎</button>
                <button onClick={()=>deleteFile(f)}>x</button>
              </div>
            </div>
          ))}
        </div>
        <div className="actions">
          <div style={{display:'flex',gap:6}}>
            <button onClick={saveProject}>Save</button>
            <button onClick={loadProject}>Load</button>
          </div>
          <input placeholder="projectId" value={projectId} onChange={e=>setProjectId(e.target.value)} />
          <label style={{display:'flex',alignItems:'center',gap:8,marginTop:8}}>
            <input type="checkbox" checked={autosave} onChange={e=>setAutosave(e.target.checked)} /> Autosave
          </label>
          <label style={{display:'flex',alignItems:'center',gap:8}}>
            Theme:
            <select value={themeMode} onChange={e=>setThemeMode(e.target.value)}>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
        </div>
      </div>
      <div className="editor">
        <Sandpack
          template="react"
          files={project.files}
          autorun
          customSetup={{
            entry: project.entry
          }}
          options={{
            showConsole: true,
            showConsoleButton: true,
            showOpenInCodeSandbox: false,
            editorWidthPercentage: 50,
          }}
          theme="dark"
          themeMode="dark"
          onFileChange={(path, code) => {
            setSelectedFile(path)
            updateCode(code)
          }}
        />
      </div>
    </div>
  )
}
