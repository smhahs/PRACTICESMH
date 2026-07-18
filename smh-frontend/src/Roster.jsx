import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Select, MenuItem, FormControl, InputLabel, IconButton, Paper, Tabs, Tab, Alert } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

export default function Roster({ isAdmin }) {

  const defaultPlayers = [
    { id: 1, nickname: 'Potter', realName: 'Кристин Чи', role: 'Тренер', teamType: 'Тренер', photo: '/images/Potter.webp', bio: 'Американская киберспортсменка и тренер, приведшая Evil Geniuses к победе на Champions 2023. С 10 июня 2026 строит состав мечты в SMH.' },
    // Тут добавишь своих 5 игроков позже:
    { id: 2, nickname: 'S1mple', realName: 'Александр Костылев', role: 'Дуэлянт', teamType: 'Основной', photo: '/images/s1mple.webp', bio: 'Украинский профессиональный киберспортсмен, признанный одним из величайших игроков в истории Counter-Strike и трижды становившийся лучшим игроком мира по версии портала HLTV (в 2018, 2021 и 2022 годах).В июле 2025 года Александр официально покинул организацию Natus Vincere (NAVI) после 9 лет сотрудничества и перешел в клуб BC.Game.В новой команде успеха Александр не сыскал и в июне 2026 решил попробовать себя в киберспортивной команде по Valorant — SMH' },
    { id: 3, nickname: 'nobody', realName: 'Senxu Wang', role: 'Дуэлянт', teamType: 'Основной', photo: '/images/nobody.jpg', bio: 'Китайский киберспортсмен, выступающий в дисциплине Valorant, является одним из ведущих игроков мирового уровня. За свою карьеру, начавшуюся в 2020 году, он завоевал множество наград, включая чемпионский титул на престижном турнире VALORANT Champions 2024 в составе команды EDward Gaming (EDG), получив при этом внушительные призовые. Его профессиональная статистика впечатляет: более 140 сыгранных матчей и заработанные призовые в размере около 245 тысяч долларов США. Nobody известен своим высоким уровнем мастерства и стабильной игрой, что принесло ему признание среди фанатов и коллег.' },
    { id: 4, nickname: 'Lysoar', realName: 'Liang Youhao', role: 'Зачинщик', teamType: 'Основной', photo: '/images/Lysoar.png', bio: 'Молодой киберспортсмен из Китая, является перспективным игроком в Valorant. За свою сравнительно короткую карьеру он успел зарекомендовать себя как стабильный участник топовых команд, заработав около 15 000 долларов призовых. Наиболее значимым достижением Lysoar стало 9 место на Valorant Champions Tour 2024 Masters Shanghai, где его команда получила внушительные призовые. Несмотря на юный возраст, Lysoar демонстрирует высокую результативность и потенциал для дальнейшего роста в профессиональной сцене Valorant.' },
    { id: 5, nickname: 'Winteryrook', realName: 'Евгений Ленько', role: 'Специалист', teamType: 'Основной', photo: '/images/Winteryrook.png', bio: 'Белорусский игрок в Valorant, за свою карьеру добился значительных успехов, заработав около 20 000 долларов призовых и сыграв более 200 матчей. Он известен своими выступлениями в составе нескольких команд, включая AlQadsiah Esports (QAD), где достиг пика своей карьеры, заняв второе место на престижном турнире Saudi eLeague 2024 Championship и получив внушительную долю от призового фонда в 32 000 долларов. За время своей карьеры Winteryrook завоевал множество наград, включая 8 золотых, 8 серебряных и 8 бронзовых медалей на различных турнирах.Посмотрим, что такого класса игрок сможет показать в SMH' },
    { id: 6, nickname: 'CHICHOO', realName: 'Shun Zhi Wan', role: 'Страж', teamType: 'Основной', photo: '/images/CHICHO.webp', bio: 'Китайский киберспортсмен, выступающий в дисциплине Valorant, является одним из самых ярких игроков своего поколения. За свою карьеру он добился значительных успехов, завоевав титул чемпиона мира на VALORANT Champions 2024 в составе команды EDG (EDward Gaming) и заработав более 240 000 долларов призовых. В его послужном списке также есть победы на крупных турнирах в Китае, а также несколько призовых мест на международных соревнованиях. Его агрессивный стиль игры и отменное владение различными агентами делают его опасным соперником для любой команды.' },
  ];

  const [players, setPlayers] = useState(() => {
    const saved = localStorage.getItem('smh_roster');
    return saved ? JSON.parse(saved) : defaultPlayers;
  });

  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [tabValue, setTabValue] = useState('Основной');
  const [showError, setShowError] = useState(false);
  const [playerData, setPlayerData] = useState({ nickname: '', realName: '', role: '', teamType: 'Основной', bio: '', photo: '' });

  const cardContainerStyle = {
    bgcolor: 'rgba(15, 25, 35, 0.8)',
    border: '1px solid rgba(255, 70, 85, 0.2)',
    p: 3,
    display: 'flex',
    gap: 3,
    mb: 2,
    position: 'relative'
  };


  const handleTabChange = (event, newValue) => setTabValue(newValue);

  const resetToDefault = () => {
    if (window.confirm("Сбросить до стандартного состава?")) setPlayers(defaultPlayers);
  };

  const handleOpenAdd = () => {
    setPlayerData({ nickname: '', realName: '', role: '', teamType: tabValue, bio: '', photo: '' });
    setIsEditing(false);
    setShowError(false);
    setOpen(true);
  };

  const handleOpenEdit = (player) => {
    setPlayerData(player);
    setEditingId(player.id);
    setIsEditing(true);
    setOpen(true);
  };

  const handleSave = () => {
    if (!playerData.nickname.trim() || !playerData.realName.trim() || !playerData.role.trim() || !playerData.bio.trim()) {
      setShowError(true);
      return;
    }
    const finalPhoto = (!playerData.photo || playerData.photo.trim() === '') ? '/images/default.jpg' : playerData.photo;
    if (isEditing) {
      setPlayers(players.map(p => p.id === editingId ? { ...playerData, photo: finalPhoto } : p));
    } else {
      setPlayers([...players, { ...playerData, id: Date.now(), photo: finalPhoto }]);
    }
    setOpen(false);
  };

  const handleDelete = (id) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const currentTabPlayers = players.filter(p => p.teamType === tabValue);

  return (
    <Box>
      <Box sx={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 4,
        gap: 2, 
        bgcolor: 'rgba(15, 25, 35, 0.85)', 
        border: '1px solid rgba(255, 70, 85, 0.35)',
        borderRadius: '4px',
        p: 1.5,
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)'
      }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          variant="scrollable" 
          scrollButtons="auto"
          sx={{
            flexGrow: 1, 
            '& .MuiTabs-indicator': { backgroundColor: '#ff4655', height: '3px' },
            '& .MuiTab-root': { 
              color: '#8f98a0', 
              fontWeight: 800, 
              fontSize: '0.95rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
              px: 2,
              '&:hover': { color: '#fff' },
              '&.Mui-selected': { color: '#ff4655' } 
            }
          }}
        >
          <Tab value="Основной" label="Основной состав" />
          <Tab value="Замена" label="Замена" />
          <Tab value="Академия" label="Академия" />
          <Tab value="Тренер" label="Тренерский штаб" />
        </Tabs>

        {/* Кнопки видны ТОЛЬКО админу */}
        {isAdmin && (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexShrink: 0 }}>
            <Button onClick={resetToDefault} sx={{ color: '#8f98a0', fontSize: '0.8rem', '&:hover': { color: '#ff4655' } }}>
              Сбросить
            </Button>
            <Button 
              variant="contained" 
              onClick={handleOpenAdd}
              sx={{ 
                bgcolor: '#ff4655', 
                color: '#fff', 
                fontWeight: 900, 
                fontSize: '0.9rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                px: 3.5,
                py: 1,
                borderRadius: '4px',
                boxShadow: '0px 0px 15px rgba(255, 70, 85, 0.4)',
                transition: 'all 0.2s',
                '&:hover': { 
                  bgcolor: '#e53e4c',
                  boxShadow: '0px 0px 22px rgba(255, 70, 85, 0.7)',
                  transform: 'scale(1.02)'
                } 
              }} 
            >
              Добавить в состав
            </Button>
          </Box>
        )}
      </Box>

      {currentTabPlayers.length === 0 ? (
        <Paper sx={{ bgcolor: 'rgba(15, 25, 35, 0.8)', border: '1px dashed #ff4655', p: 5, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ color: '#aaa', fontWeight: 600 }}>
            В этом составе пока никого нет.
          </Typography>
        </Paper>
      ) : (
        currentTabPlayers.map(p => (
          <Paper sx={cardContainerStyle} key={p.id}>
            {/* Иконки редактирования/удаления ТОЛЬКО для админа */}
            {isAdmin && (
              <Box sx={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 1 }}>
                <IconButton size="small" onClick={() => handleOpenEdit(p)} sx={{ color: '#aaa', '&:hover': { color: '#fff', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" onClick={() => handleDelete(p.id)} sx={{ color: '#ff4655', '&:hover': { color: '#ff7682', bgcolor: 'rgba(255, 70, 85, 0.1)' } }}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            )}

            <Box sx={{ width: 200, height: 200, overflow: 'hidden', flexShrink: 0, bgcolor: '#000', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <img src={p.photo} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} alt={p.nickname} />
            </Box>
            
            <Box sx={{ pr: 6 }}>
              <Typography variant="h4" sx={{ color: '#ff4655', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                {p.nickname} — <span style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 600 }}>{p.role}</span>
              </Typography>
              <Typography variant="subtitle1" sx={{ color: '#8f98a0', fontWeight: 600, mt: 0.5 }}>{p.realName}</Typography>
              <Typography variant="body1" sx={{ color: '#ccc', mt: 1.5, lineHeight: 1.6, fontSize: '0.95rem' }}>{p.bio}</Typography>
            </Box>
          </Paper>
        ))
      )}

      {/* Диалог добавления/редактирования виден только админу */}
      {isAdmin && (
        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { bgcolor: '#1f2326', border: '1px solid #ff4655', borderRadius: '4px' } }}>
          <DialogTitle sx={{ color: '#ff4655', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {isEditing ? 'Редактировать профиль' : 'Новый профиль'}
          </DialogTitle>
          <DialogContent>
            {showError && (
              <Alert severity="error" sx={{ mb: 2, mt: 1, bgcolor: 'rgba(211, 47, 47, 0.1)', color: '#ffb4ab', border: '1px solid #d32f2f', fontWeight: 600 }}>
                Пожалуйста, заполните все обязательные поля (Никнейм, Имя, Роль, Биография).
              </Alert>
            )}
            <TextField fullWidth label="Никнейм" margin="dense" value={playerData.nickname} onChange={e => setPlayerData({...playerData, nickname: e.target.value})} variant="filled" InputLabelProps={{ style: { color: '#8f98a0' } }} inputProps={{ style: { color: '#fff' } }} sx={{ bgcolor: '#15191c', mb: 1 }} />
            <TextField fullWidth label="Реальное имя" margin="dense" value={playerData.realName} onChange={e => setPlayerData({...playerData, realName: e.target.value})} variant="filled" InputLabelProps={{ style: { color: '#8f98a0' } }} inputProps={{ style: { color: '#fff' } }} sx={{ bgcolor: '#15191c', mb: 1 }} />
            <TextField fullWidth label="Роль" margin="dense" value={playerData.role} onChange={e => setPlayerData({...playerData, role: e.target.value})} variant="filled" InputLabelProps={{ style: { color: '#8f98a0' } }} inputProps={{ style: { color: '#fff' } }} sx={{ bgcolor: '#15191c', mb: 1 }} />
            <FormControl fullWidth margin="dense" variant="filled" sx={{ bgcolor: '#15191c', mb: 1 }}>
              <InputLabel id="team-type-label" style={{ color: '#8f98a0' }}>Тип состава</InputLabel>
              <Select labelId="team-type-label" value={playerData.teamType} onChange={e => setPlayerData({...playerData, teamType: e.target.value})} sx={{ color: '#fff' }}>
                <MenuItem value="Тренер">Тренер</MenuItem>
                <MenuItem value="Основной">Основной</MenuItem>
                <MenuItem value="Замена">Замена</MenuItem>
                <MenuItem value="Академия">Академия</MenuItem>
              </Select>
            </FormControl>
            <TextField fullWidth label="URL фотографии (опционально)" placeholder="https://..." margin="dense" value={playerData.photo || ''} onChange={e => setPlayerData({...playerData, photo: e.target.value})} variant="filled" InputLabelProps={{ style: { color: '#8f98a0' } }} inputProps={{ style: { color: '#fff' } }} sx={{ bgcolor: '#15191c', mb: 1 }} />
            <TextField fullWidth label="Биография" multiline rows={4} margin="dense" value={playerData.bio} onChange={e => setPlayerData({...playerData, bio: e.target.value})} variant="filled" InputLabelProps={{ style: { color: '#8f98a0' } }} inputProps={{ style: { color: '#fff' } }} sx={{ bgcolor: '#15191c' }} />
          </DialogContent>
          <DialogActions sx={{ p: 2, pt: 0 }}>
            <Button onClick={() => setOpen(false)} sx={{ color: '#aaa', fontWeight: 600 }}>Отмена</Button>
            <Button onClick={handleSave} variant="contained" sx={{ bgcolor: '#ff4655', fontWeight: 800, '&:hover': { bgcolor: '#cc3844' } }}>
              {isEditing ? 'Сохранить' : 'Добавить'}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}

  
