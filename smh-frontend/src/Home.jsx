import React, { useState } from 'react';
import { Box, Paper, Typography, Tabs, Tab, Dialog, Button } from '@mui/material';

const glassStyle = {
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(10px)',
  border: '1px solid #ff4655',
  borderRadius: 0,
  p: 4,
  mt: 2
};

export default function Home({ isAdmin }) {
  const [tabValue, setTabValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  const newsList = [
    { title: 'Приход S1mple', summary: 'Александр официально в SMH.', full: 'Александр Костылев, легенда CS, официально перешел в SMH в июне 2026 года, чтобы усилить наш основной состав по Valorant.' },
    { title: 'Новый спонсор', summary: 'Партнерство с тех-гигантом подтверждено.', full: 'Мы заключили долгосрочный контракт с технологическим гигантом, что позволит нам развивать инфраструктуру и тренировочную базу.' }
  ];

  const handleNewsClick = (news) => {
    setSelectedNews(news);
    setOpen(true);
  };

  return (
    <Box sx={{ mt: 5 }}>
      <Tabs 
        value={tabValue} 
        onChange={(e, v) => setTabValue(v)} 
        centered 
        sx={{ 
          mb: 4, 
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          borderRadius: '8px',
          padding: '5px',
          '& .MuiTab-root': { color: '#fff', fontWeight: 900, fontSize: '1.2rem', textShadow: '2px 2px 4px rgba(0,0,0,0.8)', transition: '0.3s' },
          '& .Mui-selected': { color: '#ff4655 !important', textShadow: '0px 0px 8px rgba(255, 70, 85, 0.6)' },
          '& .MuiTabs-indicator': { backgroundColor: '#ff4655', height: '4px' }
        }}
      >
        <Tab label="Обзор" />
        <Tab label="Новости" />
        <Tab label="Календарь" />
      </Tabs>

      {tabValue === 0 && (
        <Paper sx={glassStyle}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}><img src="/images/logosmh.png" alt="Logo" style={{ height: 120 }} /></Box>
          <Typography variant="h3" color="primary" align="center" sx={{ fontWeight: 900, mb: 3 }}>SMH TEAM</Typography>
          <Typography variant="h6" sx={{ textAlign: 'center', color: '#ece8e1' }}>
            Добро пожаловать в эру Шаньдунских Тигров. Наша цель — господство в Valorant через точность, скорость и технологии.
          </Typography>
        </Paper>
      )}

      {tabValue === 1 && (
        <Box sx={{ display: 'grid', gap: 2 }}>
          {newsList.map((n, i) => (
            <Paper 
              key={i} 
              onClick={() => handleNewsClick(n)} 
              sx={{ 
                ...glassStyle, 
                mt: 0, 
                cursor: 'pointer', 
                transition: '0.3s',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', borderColor: '#fff' }
              }}
            >
              <Typography variant="h5" color="primary" sx={{ fontWeight: 800 }}>{n.title}</Typography>
              <Typography sx={{ color: '#fff' }}>{n.summary}</Typography>
            </Paper>
          ))}
        </Box>
      )}

      {tabValue === 2 && (
        <Paper sx={glassStyle}>
          <Typography variant="h5" sx={{ mb: 2, color: '#ff4655' }}>Ближайшие события</Typography>
          <Typography sx={{ color: '#fff' }}>18.07 — SMH vs EDG (VCT China)</Typography>
          <Typography sx={{ color: '#fff' }}>22.07 — SMH vs TYLOO (Regular Season)</Typography>
        </Paper>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { bgcolor: '#1f2326', border: '1px solid #ff4655' } }}>
        <Typography variant="h4" sx={{ p: 3, color: '#ff4655', fontWeight: 900 }}>{selectedNews?.title}</Typography>
        <Typography sx={{ p: 3, pt: 0, color: '#ece8e1' }}>{selectedNews?.full}</Typography>
        <Button onClick={() => setOpen(false)} sx={{ m: 2, color: '#fff' }}>Закрыть</Button>
      </Dialog>
    </Box>
  );
}