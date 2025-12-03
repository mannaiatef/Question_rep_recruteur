import OpenAI from 'openai';

let openaiClient = null;

export const initializeOpenAI = (apiKey) => {
    openaiClient = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true
    });
};

export const getInterviewResponse = async (recruiterQuestion) => {
    if (!openaiClient) {
        throw new Error('OpenAI client not initialized. Please set your API key first.');
    }

    const systemPrompt = `Tu es un assistant d'entretien technique pour un candidat DevOps/Java/Cloud/Microservices.

Pour chaque question ou phrase du recruteur, tu dois fournir EXACTEMENT 3 sections dans ta réponse:

1. **Explication** : Explique en français simple ce que le recruteur veut vraiment savoir ou vérifier avec cette question.

2. **Traduction** : Si la question est en français, donne la traduction anglaise. Si elle est en anglais, donne la traduction française.

3. **Réponse suggérée** : Donne une réponse courte (2-3 phrases maximum), naturelle et professionnelle que le candidat peut dire directement. La réponse doit être dans la même langue que la question originale. Elle doit sembler authentique, pas générée par une IA.

Formate ta réponse EXACTEMENT comme ceci:

EXPLICATION:
[ton explication ici]

TRADUCTION:
[la traduction ici]

RÉPONSE:
[la réponse suggérée ici]

Sois rapide, précis et adapté au contexte technique.`;

    const completion = await openaiClient.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: recruiterQuestion }
        ],
        temperature: 0.7,
        max_tokens: 500
    });

    const response = completion.choices[0].message.content;

    // Parse the response
    const sections = {
        explanation: '',
        translation: '',
        response: ''
    };

    const explanationMatch = response.match(/EXPLICATION:\s*([\s\S]*?)(?=TRADUCTION:|$)/i);
    const translationMatch = response.match(/TRADUCTION:\s*([\s\S]*?)(?=RÉPONSE:|REPONSE:|$)/i);
    const responseMatch = response.match(/RÉ?PONSE:\s*([\s\S]*?)$/i);

    if (explanationMatch) sections.explanation = explanationMatch[1].trim();
    if (translationMatch) sections.translation = translationMatch[1].trim();
    if (responseMatch) sections.response = responseMatch[1].trim();

    return sections;
};
