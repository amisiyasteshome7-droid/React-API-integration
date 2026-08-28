import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  
  const API_URL = 'https://jsonplaceholder.typicode.com/posts/1';

  useEffect(() => {
    axios.get(API_URL)
      .then((response) => {
        console.log(response.data);
        setTitle(response.data.title);
        setBody(response.data.body);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

 
}

export default App;