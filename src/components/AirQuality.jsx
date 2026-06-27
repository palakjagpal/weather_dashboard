import React from 'react';
import { Card, Typography, Box, LinearProgress } from '@mui/material';
import { MdAir } from 'react-icons/md';

export default function AirQuality({ aqi }) {
  // Simple layout mapping for AQI mapping 1-5 level
  const getAqiLabel = (val) => {
    if (val <= 2) return { text: 'Good', color: '#4CAF50', progress: 20 };
    if (val <= 3) return { text: 'Moderate', color: '#FFC107', progress: 60 };
    return { text: 'Poor', color: '#F44336', progress: 90 };
  };

  const status = getAqiLabel(aqi);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <MdAir size={24} color="#625B71" />
        <Typography variant="h6" fontWeight="600">Air Quality Index</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: status.color }}>{status.text}</Typography>
        <Typography variant="body2" color="textSecondary">Index level: {aqi}/5</Typography>
      </Box>
      <LinearProgress 
        variant="determinate" 
        value={status.progress} 
        sx={{ 
          height: 8, 
          borderRadius: 4, 
          backgroundColor: '#E8DEF8',
          '& .MuiLinearProgress-bar': { backgroundColor: status.color }
        }} 
      />
    </Card>
  );
}