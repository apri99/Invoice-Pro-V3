body {
  margin: 0;
  font-family: 'Courier New', monospace;
  background: #f9f9f9;
  color: #222;
}
.grid {
  display: flex;
  height: 100vh;
}
.sidebar {
  width: 300px;
  background: #e0f7fa;
  padding: 1rem;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
}
.preview {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}
.logo-dropzone {
  border: 2px dashed #999;
  padding: 1rem;
  text-align: center;
  margin-bottom: 1rem;
}
textarea, input {
  width: 100%;
  margin: 0.5rem 0;
  padding: 0.5rem;
  font-family: inherit;
}
button {
  width: 100%;
  margin: 0.5rem 0;
  padding: 0.5rem;
  background: #00796b;
  color: white;
  border: none;
  cursor: pointer;
}
h1 {
  text-align: center;
  color: #00796b;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border-bottom: 1px solid #ccc;
  padding: 0.5rem;
}
.total {
  text-align: right;
  font-weight: bold;
  margin-top: 1rem;
}