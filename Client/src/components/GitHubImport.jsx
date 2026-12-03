import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiDownload, FiCheck, FiLoader } from 'react-icons/fi';

const API_BASE = import.meta.env.VITE_API_URL || '';

const GitHubImport = ({ onImportComplete }) => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState([]);
  const [selectedRepos, setSelectedRepos] = useState([]);
  const [error, setError] = useState('');
  const [importing, setImporting] = useState(false);

  const fetchGitHubRepos = async () => {
    if (!username.trim()) {
      setError('Please enter your GitHub username');
      return;
    }

    setLoading(true);
    setError('');
    setRepos([]);

    try {
      const response = await fetch(`${API_BASE}/api/github/repos?username=${encodeURIComponent(username)}`);

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const message = data.error || data.message || 'Failed to fetch repositories';

        if (message.toLowerCase().includes('rate limit')) {
          throw new Error('GitHub rate limit reached. Add a GitHub token in the server .env file to continue.');
        }

        throw new Error(message === 'Not Found' ? 'User not found' : message);
      }

      const data = await response.json();
      const filteredRepos = data
        .filter(repo => !repo.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count);

      setRepos(filteredRepos);

      if (filteredRepos.length === 0) {
        setError('No repositories found');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleRepoSelection = (repoId) => {
    setSelectedRepos(prev =>
      prev.includes(repoId)
        ? prev.filter(id => id !== repoId)
        : [...prev, repoId]
    );
  };

  const selectAll = () => {
    setSelectedRepos(repos.map(repo => repo.id));
  };

  const deselectAll = () => {
    setSelectedRepos([]);
  };

  const importSelectedRepos = async () => {
    if (selectedRepos.length === 0) {
      alert('Please select at least one repository');
      return;
    }

    setImporting(true);
    let successCount = 0;
    let failCount = 0;

    try {
      for (const repoId of selectedRepos) {
        const repo = repos.find(r => r.id === repoId);
        if (!repo) continue;

        // Prepare project data
        const projectData = {
          title: repo.name
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' '),
          subtitle: repo.description || 'GitHub Repository',
          description: repo.description || `A ${repo.language || 'software'} project. ${repo.homepage ? 'Visit the live demo for more information.' : 'Check out the source code on GitHub.'}`,
          image: `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
          category: repo.language || 'Other',
          status: repo.homepage ? 'Live' : 'In Development',
          featured: false,
          demo_url: repo.homepage || '',
          github_url: repo.html_url,
          technologies: repo.topics && repo.topics.length > 0 
            ? repo.topics 
            : repo.language 
              ? [repo.language] 
              : [],
          stats: {
            stars: repo.stargazers_count.toString(),
            forks: repo.forks_count.toString(),
            language: repo.language || 'N/A'
          }
        };

        // Send to backend
        try {
          const response = await fetch(`${API_BASE}/api/projects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(projectData)
          });

          if (response.ok) {
            successCount++;
          } else {
            failCount++;
          }
        } catch (err) {
          failCount++;
          console.error(`Failed to import ${repo.name}:`, err);
        }
      }

      alert(`Import complete!\n✅ Success: ${successCount}\n❌ Failed: ${failCount}`);
      
      if (successCount > 0) {
        setRepos([]);
        setSelectedRepos([]);
        setUsername('');
        if (onImportComplete) onImportComplete();
      }
    } catch (err) {
      alert('Import failed: ' + err.message);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
          <FiGithub size={20} className="text-white" />
        </div>
        <div>
          <h3 className="text-xl font-black">Import from GitHub</h3>
          <p className="text-gray-400 text-sm">Automatically fetch your repositories</p>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && fetchGitHubRepos()}
            placeholder="Enter GitHub username (e.g., yeronket)"
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            disabled={loading}
          />
          <button
            onClick={fetchGitHubRepos}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <FiLoader size={20} className="animate-spin" />
                Fetching...
              </>
            ) : (
              <>
                <FiGithub size={20} />
                Fetch Repos
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <p className="text-red-400 text-sm font-bold mb-2">❌ Error</p>
            <p className="text-red-400 text-sm">{error}</p>
            {error.toLowerCase().includes('connection') || error.toLowerCase().includes('timeout') ? (
              <div className="mt-3 pt-3 border-t border-red-500/20">
                <p className="text-red-300 text-xs font-bold mb-1">Troubleshooting:</p>
                <ul className="text-red-300 text-xs space-y-1 ml-4 list-disc">
                  <li>Check your internet connection</li>
                  <li>Verify you can access github.com in your browser</li>
                  <li>Check if a firewall or proxy is blocking the connection</li>
                  <li>Try restarting the backend server</li>
                </ul>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Repository List */}
      {repos.length > 0 && (
        <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-black">
              Found {repos.length} repositories
              {selectedRepos.length > 0 && ` (${selectedRepos.length} selected)`}
            </h4>
            <div className="flex gap-2">
              <button
                onClick={selectAll}
                className="px-4 py-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
              >
                Select All
              </button>
              <button
                onClick={deselectAll}
                className="px-4 py-2 text-sm font-bold text-gray-400 hover:text-gray-300 transition-colors"
              >
                Deselect All
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {repos.map((repo) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedRepos.includes(repo.id)
                    ? 'bg-blue-500/10 border-blue-500/30'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
                onClick={() => toggleRepoSelection(repo.id)}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    selectedRepos.includes(repo.id)
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-white/20'
                  }`}>
                    {selectedRepos.includes(repo.id) && (
                      <FiCheck size={14} className="text-white" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-black text-white">{repo.name}</h5>
                      {repo.language && (
                        <span className="px-2 py-1 text-xs font-bold bg-blue-500/20 text-blue-400 rounded">
                          {repo.language}
                        </span>
                      )}
                      {repo.homepage && (
                        <span className="px-2 py-1 text-xs font-bold bg-green-500/20 text-green-400 rounded">
                          Live
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm mb-2">
                      {repo.description || 'No description available'}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>⭐ {repo.stargazers_count}</span>
                      <span>🍴 {repo.forks_count}</span>
                      {repo.topics && repo.topics.length > 0 && (
                        <span>🏷️ {repo.topics.length} topics</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {selectedRepos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 pt-6 border-t border-white/10"
            >
              <button
                onClick={importSelectedRepos}
                disabled={importing}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {importing ? (
                  <>
                    <FiLoader size={20} className="animate-spin" />
                    Importing {selectedRepos.length} project{selectedRepos.length > 1 ? 's' : ''}...
                  </>
                ) : (
                  <>
                    <FiDownload size={20} />
                    Import {selectedRepos.length} Selected Project{selectedRepos.length > 1 ? 's' : ''}
                  </>
                )}
              </button>
            </motion.div>
          )}
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
        <p className="text-blue-400 text-sm font-medium">
          <strong>💡 Tip:</strong> This will import repository name, description, URL, language, topics, stars, and homepage. You can edit any project after import.
        </p>
      </div>
    </div>
  );
};

export default GitHubImport;
