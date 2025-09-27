import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ExplorePage = () => {
  const [internships, setInternships] = useState([]);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        // This GET request fetches data from your backend
        const res = await axios.get('http://localhost:5000/api/internships');
        setInternships(res.data);
      } catch (error) {
        console.error("Could not fetch internships", error);
      }
    };
    
    fetchInternships();
  }, []);

  return (
    <div>
      {internships.map(internship => (
        <div key={internship._id}>
          <h2>{internship.title}</h2>
          <p>{internship.company} - {internship.sector}</p>
        </div>
      ))}
    </div>
  );
};