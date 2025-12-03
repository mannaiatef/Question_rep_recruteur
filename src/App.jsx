import { useState, useEffect } from 'react';
import { InputSection } from './components/InputSection';
import { ResponseCard } from './components/ResponseCard';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { initializeOpenAI, getInterviewResponse } from './services/ai';
import { Lightbulb, Languages, MessageSquare, Key, Loader2 } from 'lucide-react';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [isApiKeySet, setIsApiKeySet] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [response, setResponse] = useState({
    explanation: '',
    translation: '',
    response: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript
  } = useSpeechRecognition();

  // Load API key from localStorage
  useEffect(() => {
    const savedApiKey = localStorage.getItem('openai_api_key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      initializeOpenAI(savedApiKey);
      setIsApiKeySet(true);
    }
  }, []);

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('openai_api_key', apiKey);
      initializeOpenAI(apiKey);
      setIsApiKeySet(true);
    }
  };

  const handleSubmit = async (question) => {
    if (!question.trim()) return;

    setIsLoading(true);
    setError('');

    try {
      const result = await getInterviewResponse(question);
      setResponse(result);
      resetTranscript();
    } catch (err) {
      setError(err.message || 'Une erreur est survenue. Vérifiez votre clé API.');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // API Key Setup Screen
  if (!isApiKeySet) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="glass rounded-2xl p-8 max-w-md w-full shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <Key className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-100">Configuration</h1>
          </div>

          <p className="text-gray-400 mb-6">
            Pour utiliser l'assistant d'entretien, veuillez entrer votre clé API OpenAI.
            Elle sera stockée localement dans votre navigateur.
          </p>

          <div className="space-y-4">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />

            <button
              onClick={handleSaveApiKey}
              disabled={!apiKey.trim()}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-300 shadow-lg"
            >
              Enregistrer
            </button>

            <p className="text-xs text-gray-500 text-center">
              Vous pouvez obtenir une clé API sur{' '}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                platform.openai.com
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Main Application
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Assistant d'Entretien
          </h1>
          <p className="text-gray-400 text-lg">
            Votre copilote pour réussir vos entretiens techniques
          </p>
          <button
            onClick={() => {
              localStorage.removeItem('openai_api_key');
              setIsApiKeySet(false);
              setApiKey('');
            }}
            className="mt-2 text-sm text-gray-500 hover:text-gray-400 transition-colors"
          >
            Changer la clé API
          </button>
        </div>

        {/* Input Section */}
        <div className="mb-8">
          <InputSection
            onSubmit={handleSubmit}
            isListening={isListening}
            onStartListening={startListening}
            onStopListening={stopListening}
            transcript={transcript}
            textInput={textInput}
            onTextInputChange={setTextInput}
            isSupported={isSupported}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400">
            {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            <span className="ml-3 text-gray-400">Génération de la réponse...</span>
          </div>
        )}

        {/* Response Cards */}
        {!isLoading && (response.explanation || response.translation || response.response) && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ResponseCard
              title="Explication"
              content={response.explanation}
              icon={Lightbulb}
              gradient="from-yellow-500 to-orange-600"
            />
            <ResponseCard
              title="Traduction"
              content={response.translation}
              icon={Languages}
              gradient="from-green-500 to-teal-600"
            />
            <ResponseCard
              title="Réponse suggérée"
              content={response.response}
              icon={MessageSquare}
              gradient="from-blue-500 to-purple-600"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
