
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ShortenerForm from './components/ShortenerForm';
import StatisticsPage from './components/StatisticsPage';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';

function App() {
  return (
    <Router>
      <AppBar position= "static">
        <Toolbar>
          <Typography variant ="h6" sx={{ flexGrow: 1 }}>
            React URL Shortener
          </Typography>
          <Button color= "inherit" component={Link} to ="/">Shortener URL</Button>
          <Button color ="inherit" component={Link} to="/stats">Statistics</Button>
        </Toolbar>
      </AppBar>
      <Container sx ={{ mt: 4 }}>
        <Routes>
          <Route path= "/" element={<ShortenerForm />} />
          <Route path="/stats" element = {<StatisticsPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
