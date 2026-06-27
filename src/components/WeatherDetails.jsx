import React from 'react';
import { WiThermometer, WiHumidity, WiStrongWind, WiBarometer } from 'react-icons/wi';
import { Card, Typography, Box } from '@mui/material';
import Grid from '@mui/material/Grid';

export default function WeatherDetails({ data }) {
  const metrics = [
    { icon: <WiThermometer size={32} color="#6750A4" />, label: 'Feels Like', value: `${data.feelsLike}°C` },
    { icon: <WiHumidity size={32} color="#6750A4" />, label: 'Humidity', value: `${data.humidity}%` },
    { icon: <WiStrongWind size={32} color="#6750A4" />, label: 'Wind Speed', value: `${data.windSpeed} km/h` },
    { icon: <WiBarometer size={32} color="#6750A4" />, label: 'Pressure', value: `${data.pressure} hPa` },
  ];

  return (
    <Card sx={{ background: 'linear-gradient(135deg, #EADDFF 0%, #FFFFFF 100%)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" color="textPrimary">{data.city}</Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '3.5rem', md: '5rem' }, fontWeight: 700, my: 1 }}>
            {data.temp}°C
          </Typography>
          <Typography variant="subtitle1" color="textSecondary" sx={{ textTransform: 'capitalize' }}>
            {data.description}
          </Typography>
        </Box>
        <Box sx={{ ml: 'auto', fontSize: '70px', display: 'flex', alignItems: 'center' }}>
          {data.weatherIcon}
        </Box>
      </Box>

      <Grid container spacing={2}>
        {metrics.map((item, index) => (
          <Grid size={{ xs: 6, sm: 3 }} key={index}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5, borderRadius: '16px', backgroundColor: '#FEF7FF' }}>
              {item.icon}
              <Box>
                <Typography variant="caption" color="textSecondary" display="block">{item.label}</Typography>
                <Typography variant="body1" fontWeight="600">{item.value}</Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Card>
  );
}