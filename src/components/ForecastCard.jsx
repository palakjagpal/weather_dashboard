import React from 'react';
import { Card, Typography, Box } from '@mui/material';

export default function ForecastCard({ forecast }) {
  return (
    <Card sx={{ height: '100%' }}>
      <Typography variant="h6" fontWeight="600" sx={{ mb: 2 }}>5-Day Forecast</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {forecast.map((day, index) => (
          <Box 
            key={index} 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              p: 1.5,
              borderRadius: '16px',
              '&:hover': { backgroundColor: '#F3EDF7' }
            }}
          >
            <Typography variant="body1" sx={{ width: '80px', fontWeight: 500 }}>{day.day}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', fontSize: '28px' }}>
              {day.icon}
            </Box>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', width: '90px' }}>
              <Typography variant="body1" fontWeight="600">{day.max}°</Typography>
              <Typography variant="body1" color="textSecondary">{day.min}°</Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Card>
  );
}