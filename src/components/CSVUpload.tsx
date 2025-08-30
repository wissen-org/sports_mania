import React, { useState } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { Match } from '../types';

interface CSVUploadProps {
  onUpload: (matches: Omit<Match, 'id'>[]) => void;
  onCancel: () => void;
}

export const CSVUpload: React.FC<CSVUploadProps> = ({ onUpload, onCancel }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [previewData, setPreviewData] = useState<Omit<Match, 'id'>[]>([]);

  const sampleCSV = `sport,teamA,teamB,date,time,venue,status,category
football,Thunder Hawks,Lightning Bolts,2025-01-25,14:00,Main Stadium,future,
cricket,Royal Strikers,Champion Warriors,2025-01-26,10:00,Cricket Ground A,future,
chess,Sky Rockets,Court Masters,2025-01-27,19:00,Chess Hall 1,future,
badminton,Shuttle Stars,Smash Legends,2025-01-28,11:00,Badminton Hall A,future,Men's Singles
badminton,Thunder Duo,Lightning Pair,2025-01-29,14:00,Badminton Hall A,future,Men's Doubles`;

  const downloadSample = () => {
    const blob = new Blob([sampleCSV], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-fixtures.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const parseCSV = (csvText: string): Omit<Match, 'id'>[] => {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    const requiredHeaders = ['sport', 'teamA', 'teamB', 'date', 'time'];
    const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));
    
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(', ')}`);
    }

    const matches: Omit<Match, 'id'>[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const row: { [key: string]: string } = {};
      
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });

      // Validate sport
      const validSports = ['football', 'cricket', 'chess', 'badminton'];
      if (!validSports.includes(row.sport)) {
        throw new Error(`Invalid sport "${row.sport}" on line ${i + 1}. Valid sports: ${validSports.join(', ')}`);
      }

      // Validate status
      const validStatuses = ['upcoming', 'completed', 'future'];
      const status = row.status || 'future';
      if (!validStatuses.includes(status)) {
        throw new Error(`Invalid status "${status}" on line ${i + 1}. Valid statuses: ${validStatuses.join(', ')}`);
      }

      // Validate date format
      if (row.date && !row.date.match(/^\d{4}-\d{2}-\d{2}$/)) {
        throw new Error(`Invalid date format "${row.date}" on line ${i + 1}. Use YYYY-MM-DD format`);
      }

      // Validate time format
      if (row.time && !row.time.match(/^\d{2}:\d{2}$/)) {
        throw new Error(`Invalid time format "${row.time}" on line ${i + 1}. Use HH:MM format`);
      }

      const match: Omit<Match, 'id'> = {
        sport: row.sport as 'football' | 'cricket' | 'chess' | 'badminton',
        teamA: row.teamA,
        teamB: row.teamB,
        date: row.date,
        time: row.time,
        status: status as 'upcoming' | 'completed' | 'future',
        venue: row.venue || undefined,
        winner: row.status === 'completed' ? row.winner : undefined,
        category: row.sport === 'badminton' && row.category ? row.category : undefined
      };

      matches.push(match);
    }

    return matches;
  };

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.csv')) {
      setErrorMessage('Please upload a CSV file');
      setUploadStatus('error');
      return;
    }

    setUploadStatus('processing');
    setErrorMessage('');

    try {
      const text = await file.text();
      const matches = parseCSV(text);
      setPreviewData(matches);
      setUploadStatus('success');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to parse CSV file');
      setUploadStatus('error');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleUpload = () => {
    onUpload(previewData);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gray-900 rounded-xl p-8 border-2 border-blue-400">
        <h2 className="text-2xl font-black text-white mb-6 flex items-center">
          <Upload className="h-6 w-6 mr-2 text-blue-400" />
          Upload Fixtures via CSV
        </h2>

        {/* Sample CSV Download */}
        <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold mb-2">Need a template?</h3>
              <p className="text-gray-400 text-sm">Download our sample CSV file to see the correct format</p>
            </div>
            <button
              onClick={downloadSample}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              <FileText className="h-4 w-4" />
              <span>Download Sample</span>
            </button>
          </div>
        </div>

        {/* CSV Format Info */}
        <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <h3 className="text-white font-bold mb-3">CSV Format Requirements:</h3>
          <div className="text-gray-300 text-sm space-y-2">
            <p><strong>Required columns:</strong> sport, teamA, teamB, date, time</p>
            <p><strong>Optional columns:</strong> venue, status, category (for badminton)</p>
            <p><strong>Valid sports:</strong> football, cricket, chess, badminton</p>
            <p><strong>Valid statuses:</strong> upcoming, completed, future (default: future)</p>
            <p><strong>Date format:</strong> YYYY-MM-DD (e.g., 2025-01-25)</p>
            <p><strong>Time format:</strong> HH:MM (e.g., 14:30)</p>
            <p><strong>Badminton categories:</strong> Men's Singles, Men's Doubles, Women's Singles, Women's Doubles, Mixed Doubles</p>
          </div>
        </div>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
            dragActive
              ? 'border-blue-400 bg-blue-50'
              : uploadStatus === 'error'
              ? 'border-red-400 bg-red-50'
              : uploadStatus === 'success'
              ? 'border-green-400 bg-green-50'
              : 'border-gray-600 bg-gray-800 hover:border-blue-400'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onDragEnter={() => setDragActive(true)}
          onDragLeave={() => setDragActive(false)}
        >
          <input
            type="file"
            accept=".csv"
            onChange={handleFileInput}
            className="hidden"
            id="csv-upload"
          />
          
          <label htmlFor="csv-upload" className="cursor-pointer">
            <div className="flex flex-col items-center space-y-4">
              {uploadStatus === 'processing' ? (
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
              ) : uploadStatus === 'error' ? (
                <AlertCircle className="h-12 w-12 text-red-500" />
              ) : uploadStatus === 'success' ? (
                <CheckCircle className="h-12 w-12 text-green-500" />
              ) : (
                <Upload className="h-12 w-12 text-gray-400" />
              )}
              
              <div>
                {uploadStatus === 'processing' && (
                  <p className="text-blue-600 font-bold">Processing CSV file...</p>
                )}
                {uploadStatus === 'error' && (
                  <div>
                    <p className="text-red-600 font-bold mb-2">Upload Failed</p>
                    <p className="text-red-500 text-sm">{errorMessage}</p>
                  </div>
                )}
                {uploadStatus === 'success' && (
                  <div>
                    <p className="text-green-600 font-bold mb-2">CSV Parsed Successfully!</p>
                    <p className="text-green-500 text-sm">{previewData.length} matches ready to import</p>
                  </div>
                )}
                {uploadStatus === 'idle' && (
                  <div>
                    <p className="text-white font-bold mb-2">Drop your CSV file here</p>
                    <p className="text-gray-400 text-sm">or click to browse files</p>
                  </div>
                )}
              </div>
            </div>
          </label>
        </div>

        {/* Preview Data */}
        {uploadStatus === 'success' && previewData.length > 0 && (
          <div className="mt-6">
            <h3 className="text-white font-bold mb-4">Preview ({previewData.length} matches):</h3>
            <div className="bg-gray-800 rounded-lg p-4 max-h-64 overflow-y-auto">
              <div className="space-y-2">
                {previewData.slice(0, 5).map((match, index) => (
                  <div key={index} className="text-sm text-gray-300 p-2 bg-gray-700 rounded">
                    <span className="font-bold text-yellow-400">{match.sport.toUpperCase()}</span>
                    {match.category && <span className="text-blue-400"> ({match.category})</span>}
                    : {match.teamA} vs {match.teamB} - {match.date} at {match.time}
                    {match.venue && <span className="text-gray-400"> @ {match.venue}</span>}
                  </div>
                ))}
                {previewData.length > 5 && (
                  <p className="text-gray-400 text-center">... and {previewData.length - 5} more matches</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-4 pt-6">
          {uploadStatus === 'success' && (
            <button
              onClick={handleUpload}
              className="flex-1 flex items-center justify-center space-x-2 bg-green-600 text-white py-4 px-6 rounded-lg font-black hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="h-5 w-5" />
              <span>Import {previewData.length} Matches</span>
            </button>
          )}
          <button
            onClick={onCancel}
            className="flex-1 flex items-center justify-center space-x-2 bg-gray-700 text-white py-4 px-6 rounded-lg font-bold hover:bg-gray-600 transition-colors"
          >
            <span>Cancel</span>
          </button>
        </div>
      </div>
    </div>
  );
};