import React, { useEffect, useState } from 'react';
import { Typography, Paper, List, ListItem, ListItemText, CircularProgress } from '@mui/material';

// Simulated fetchStats function (mock)
const fetchStats = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          shortUrl: 'http://localhost:3000/abc123',
          clicks: 42,
          expiry: new Date(Date.now() + 1000000).toLocaleString()
        },
        {
          shortUrl: 'http://localhost:3000/xyz456',
          clicks: 18,
          expiry: new Date(Date.now() + 5000000).toLocaleString()
        },
        {
          shortUrl: 'http://localhost:3000/qwe789',
          clicks: 7,
          expiry: new Date(Date.now() + 3000000).toLocaleString()
        }
      ]);
    }, 1000); // simulate network delay
  });
};

const StatisticsPage = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats().then((data) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        URL Click Statistics
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        <List>
          {stats.map((item, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={`Short URL: ${item.shortUrl}`}
                secondary={`Clicks: ${item.clicks} | Expires at: ${item.expiry}`}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
};

export default StatisticsPage;
