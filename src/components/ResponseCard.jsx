export const ResponseCard = ({ title, content, icon: Icon, gradient }) => {
    return (
        <div className="glass glass-hover rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient}`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-100">{title}</h3>
            </div>

            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                {content || (
                    <span className="text-gray-500 italic">En attente de réponse...</span>
                )}
            </div>
        </div>
    );
};
