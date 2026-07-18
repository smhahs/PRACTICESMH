import React, { useState } from 'react';
import { Box, Typography, Paper, Chip, Button, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Matches({ isAdmin }) {
  const [matches, setMatches] = useState([
    { id: 1, opponent: 'Paper Rex', date: '15 Июля 2026', status: 'WIN', score: '2 : 1', tournament: 'VCT Pacific Stage 2' },
    { id: 2, opponent: 'EDward Gaming', date: '20 Июля 2026', status: 'UPCOMING', score: '- : -', tournament: 'Champions Tour' },
    { id: 3, opponent: 'Sentinels', date: '05 Августа 2026', status: 'UPCOMING', score: '- : -', tournament: 'Champions Tour' },
  ]);

  const handleDelete = (id) => {
    if (!isAdmin) return;
    setMatches(matches.filter(m => m.id !== id));
  };

  return (
    <Box sx={{ mt: 5, px: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#ff4655', textTransform: 'uppercase', fontWeight: 900, textShadow: '2px 2px 4px #000' }}>
          Расписание и результаты
        </Typography>
        {isAdmin && (
          <Button variant="contained" sx={{ bgcolor: '#ff4655', borderRadius: 0 }}>+ Добавить матч</Button>
        )}
      </Box>
      
      {matches.map((match) => (
        <Paper 
          key={match.id}
          sx={{ 
            bgcolor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(10px)',
            border: '1px solid #ff4655',
            borderRadius: 0,
            p: 3,
            mb: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            transition: '0.3s',
            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' }
          }}
        >
          {isAdmin && (
            <IconButton 
              onClick={() => handleDelete(match.id)} 
              sx={{ position: 'absolute', top: 5, right: 5, color: '#ff4655' }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          )}

          <Box>
            <Typography variant="h5" sx={{ color: '#fff', fontWeight: 900, textTransform: 'uppercase' }}>
              SMH <span style={{ color: '#ff4655' }}>vs</span> {match.opponent}
            </Typography>
            <Typography variant="body2" sx={{ color: '#aaa', mt: 0.5, fontWeight: 600 }}>
              {match.date} • {match.tournament}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
            <Chip 
              label={match.status} 
              sx={{ 
                borderRadius: 0, 
                fontWeight: 900, 
                bgcolor: match.status === 'WIN' ? '#4caf50' : '#ff4655',
                color: '#fff',
                width: 100
              }} 
            />
            <Typography variant="h4" sx={{ color: '#fff', fontWeight: 900, minWidth: '80px', textAlign: 'right' }}>
              {match.score}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}