import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EditorNew from './pages/EditorNew';
import { ConfigProvider, theme } from 'antd';

function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#3b82f6',
          colorBgContainer: '#1e293b',
          colorBgElevated: '#1e293b',
        },
      }}
    >
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/editor/:id" element={<EditorNew />} />
        </Routes>
      </Router>
    </ConfigProvider>
  );
}

export default App;
