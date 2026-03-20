import React, { useState } from 'react';
import { Chessboard } from 'react-chessboard';
import { uploadGame, getGameMoves, startGameAnalysis, getGame, getGameAnalysis } from '../services/api';

const GameAnalysis: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [gameId, setGameId] = useState<number | null>(null);
  const [moves, setMoves] = useState<any[]>([]);
  const [analysis, setAnalysis] = useState<any[]>([]);
  const [position, setPosition] = useState('start');
  const [selectedMoveId, setSelectedMoveId] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const fetchMoves = async (id: number) => {
    try {
      const res = await getGameMoves(id);
      setMoves(res.data);
      if (res.data.length > 0) {
        setPosition(res.data[0].fen_before);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage('Unable to load moves.');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setStatusMessage('Please select a PGN file to upload.');
      return;
    }

    try {
      setLoading(true);
      setStatusMessage('Uploading game...');
      const response = await uploadGame(file);
      const uploadedGame = response.data;
      setGameId(uploadedGame.id);
      setStatusMessage('Game uploaded successfully. Fetching moves...');
      await fetchMoves(uploadedGame.id);
      setStatusMessage('Game uploaded. Ready to analyze.');
    } catch (err: any) {
      console.error(err);
      setStatusMessage(err.response?.data?.detail || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const refreshAnalysis = async () => {
    if (!gameId) return;
    try {
      const analysisRes = await getGameAnalysis(gameId);
      setAnalysis(analysisRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAnalyze = async () => {
    if (!gameId) {
      setStatusMessage('Upload a game first.');
      return;
    }

    try {
      setLoading(true);
      setStatusMessage('Starting analysis...');
      await startGameAnalysis(gameId);

      let loopCount = 0;
      while (loopCount < 20) {
        const gameRes = await getGame(gameId);
        const status = gameRes.data.analysis_status;

        if (status === 'completed') {
          setStatusMessage('Analysis completed. Loading results...');
          await refreshAnalysis();
          break;
        }

        if (status === 'failed') {
          setStatusMessage('Analysis failed.');
          break;
        }

        setStatusMessage(`Analyzing... (${loopCount + 1})`);
        await new Promise(resolve => setTimeout(resolve, 2000));
        loopCount += 1;
      }

      if (loopCount >= 20) {
        setStatusMessage('Analysis is taking longer than expected. Please wait and refresh.');
      }
    } catch (err: any) {
      console.error(err);
      setStatusMessage(err.response?.data?.detail || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleMoveClick = (move: any) => {
    setSelectedMoveId(move.id);
    setPosition(move.fen_after || move.fen_before || 'start');
  };

  const selectedAnalysis = analysis.find((item) => item.move_id === selectedMoveId);

  return (
    <div>
      <h2>Game Analysis</h2>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        <div className="chessboard-container">
          <Chessboard position={position} boardWidth={400} arePiecesDraggable={false} />
        </div>

        <div style={{ flex: 1 }}>
          <div className="card">
            <h3>Upload Game</h3>
            <div className="form-group">
              <input type="file" accept=".pgn" onChange={handleFileChange} />
            </div>
            <button className="btn" onClick={handleUpload} disabled={loading}>
              Upload and Parse PGN
            </button>
            <button className="btn btn-secondary" style={{ marginLeft: '1rem' }} onClick={handleAnalyze} disabled={!gameId || loading}>
              Analyze Game
            </button>
            <p>{statusMessage}</p>
          </div>

          <div className="card">
            <h3>Move List</h3>
            <div className="move-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {moves.length === 0 && <p>No moves loaded yet.</p>}
              {moves.map((move, index) => (
                <div
                  key={move.id || index}
                  className={`move-item ${selectedMoveId === move.id ? 'selected' : ''}`}
                  onClick={() => handleMoveClick(move)}
                >
                  {move.move_number}. {move.move_san}
                </div>
              ))}
            </div>
          </div>

          {selectedMoveId !== null && selectedAnalysis && (
            <div className="analysis-panel">
              <h4>Analysis for Move {selectedAnalysis.move_id}</h4>
              <p><strong>Evaluation:</strong> {selectedAnalysis.evaluation}</p>
              <p><strong>Best Move:</strong> {selectedAnalysis.best_move || 'N/A'}</p>
              <p><strong>Principal Variation:</strong> {selectedAnalysis.principal_variation || 'N/A'}</p>
              <p><strong>Blunder:</strong> {selectedAnalysis.is_blunder ? selectedAnalysis.blunder_type : 'No'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameAnalysis;
