import { Mic, MicOff, Send } from 'lucide-react';

export const InputSection = ({
    onSubmit,
    isListening,
    onStartListening,
    onStopListening,
    transcript,
    textInput,
    onTextInputChange,
    isSupported
}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (textInput.trim()) {
            onSubmit(textInput);
        }
    };

    const handleUseTranscript = () => {
        if (transcript) {
            onTextInputChange(transcript);
        }
    };

    return (
        <div className="glass rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Question du recruteur
            </h2>

            {/* Voice Input */}
            {isSupported && (
                <div className="mb-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={isListening ? onStopListening : onStartListening}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${isListening
                                    ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/50'
                                    : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50'
                                }`}
                        >
                            {isListening ? (
                                <>
                                    <MicOff className="w-5 h-5" />
                                    Arrêter
                                </>
                            ) : (
                                <>
                                    <Mic className="w-5 h-5" />
                                    Écouter
                                </>
                            )}
                        </button>

                        {isListening && (
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                                <span className="text-sm text-gray-400">En écoute...</span>
                            </div>
                        )}
                    </div>

                    {transcript && (
                        <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                            <p className="text-sm text-gray-400 mb-1">Transcription:</p>
                            <p className="text-gray-200">{transcript}</p>
                            <button
                                onClick={handleUseTranscript}
                                className="mt-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                            >
                                Utiliser cette transcription →
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Text Input */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                        Ou tapez la question manuellement
                    </label>
                    <textarea
                        value={textInput}
                        onChange={(e) => onTextInputChange(e.target.value)}
                        placeholder="Ex: Parlez-moi de votre expérience avec Kubernetes..."
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                        rows="4"
                    />
                </div>

                <button
                    type="submit"
                    disabled={!textInput.trim()}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-300 shadow-lg"
                >
                    <Send className="w-5 h-5" />
                    Obtenir une réponse
                </button>
            </form>
        </div>
    );
};
