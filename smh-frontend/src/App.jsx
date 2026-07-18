import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, Button, Container, Box, Dialog, TextField, Typography } from '@mui/material';
import Roster from './Roster';
import Matches from './Matches';
import Home from './Home'; // Вынеси Home в отдельный файл, если еще не сделал

const valorantTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ff4655' },
    background: { default: '#0f1923', paper: '#1f2326' },
    text: { primary: '#ece8e1', secondary: '#8b978f' }
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 0, fontWeight: 700, fontSize: '1rem' } } },
    MuiAppBar: { styleOverrides: { root: { backgroundColor: 'rgba(17, 17, 17, 0.9)', borderBottom: '2px solid #ff4655' } } },
  },
});

const glassStyle = {
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(10px)',
  border: '1px solid #ff4655',
  borderRadius: 0,
  p: 4,
  mt: 2
};


function App() {
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');
  const [loginOpen, setLoginOpen] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (password === 'admin123') { // Тут твой пароль
      setIsAdmin(true);
      localStorage.setItem('isAdmin', 'true');
      setLoginOpen(false);
      setPassword('');
    } else {
      alert('Неверный пароль');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
  };

  return (
    <ThemeProvider theme={valorantTheme}>
      <Box sx={{ minHeight: '100vh', backgroundImage: 'url(/images/bg.png)', backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <CssBaseline />
        <Router>
          <AppBar position="sticky">
            <Toolbar>
              <img src="/images/logosmh.png" alt="Logo" style={{ height: 50, marginRight: 30 }} />
              <Button color="inherit" component={Link} to="/">Главная</Button>
              <Button color="inherit" component={Link} to="/roster">Состав</Button>
              <Button color="inherit" component={Link} to="/matches">Матчи</Button>
              
              <Box sx={{ ml: 'auto' }}>
                {isAdmin ? (
                  <Button color="inherit" onClick={handleLogout}>Выйти (Админ)</Button>
                ) : (
                  <Button color="inherit" onClick={() => setLoginOpen(true)}>Войти</Button>
                )}
              </Box>
            </Toolbar>
          </AppBar>

          {/* Диалог логина */}
          <Dialog open={loginOpen} onClose={() => setLoginOpen(false)} PaperProps={{ sx: { p: 2, bgcolor: '#1f2326' } }}>
            <Typography variant="h6" color="primary">Вход администратора</Typography>
            <TextField type="password" value={password} onChange={(e) => setPassword(e.target.value)} label="Пароль" margin="normal" fullWidth />
            <Button onClick={handleLogin} variant="contained" color="primary">Войти</Button>
          </Dialog>

          <Container>
            <Routes>
              <Route path="/" element={<Home isAdmin={isAdmin} />} />
              <Route path="/roster" element={<Roster isAdmin={isAdmin} />} />
              <Route path="/matches" element={<Matches isAdmin={isAdmin} />} />
            </Routes>
          </Container>
        </Router>
      </Box>
    </ThemeProvider>
  );
}

export default App;