'use client';
import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!term) return;
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:4000/search?term=${term}`);
      setResults(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Backend server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 font-sans">
      <h1 className="text-2xl font-bold mb-6 border-b pb-2">iTunes Search</h1>
      
      <div className="flex gap-2 mb-8">
        <input 
          type="text" 
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search for something..."
          className="flex-1 p-2 border border-gray-300 rounded shadow-sm outline-none focus:border-blue-500"
        />
        <button 
          onClick={handleSearch}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Search
        </button>
      </div>

      <div className="space-y-4">
        {results.map((item: any) => (
          <div key={item.id} className="flex items-center p-3 border rounded bg-white shadow-sm">
            <img 
              src={item.artworkUrl} 
              alt={item.title} 
              className="w-16 h-16 rounded mr-4 object-cover" 
            />
            <div>
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.artist}</p>
            </div>
          </div>
        ))}

        {results.length === 0 && (
          <p className="text-gray-400 text-center py-10">No results found.</p>
        )}
      </div>
    </div>
  );
}