import React from 'react';
import { Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

const ShortenerResult = ({ results }) => {
  return (
    <Paper sx={{ mt: 4, p: 3 }}>
      <Typography variant="h6">Shortened URLs</Typography>
      <List>
        {results.map((res, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={`Short URL: ${res.shortUrl}`}
              secondary={`Expires at: ${res.expiry}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ShortenerResult;
