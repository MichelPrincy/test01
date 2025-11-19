import React, { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const questions = [
    { question: "1. Publier 10 fois par jour augmente vos performances ?", answers: ["Oui", "Non"], correct: 1, trap: true },
    { question: "2. L’achat de faux abonnés peut améliorer votre crédibilité ?", answers: ["Oui", "Non"], correct: 1, trap: true },
    { question: "3. Répondre rapidement aux commentaires améliore l'engagement ?", answers: ["Oui", "Non"], correct: 0 },
    { question: "4. Les hashtags aident à amplifier la portée ?", answers: ["Oui", "Non"], correct: 0 },
    { question: "5. Publier durant les heures actives augmente l’impact ?", answers: ["Oui", "Non"], correct: 0 },
    { question: "6. Les vidéos courtes obtiennent plus d'interactions ?", answers: ["Oui", "Non"], correct: 0 },
    { question: "7. Les commentaires pertinents peuvent attirer des clients ?", answers: ["Oui", "Non"], correct: 0 },
    { question: "8. Publier trop souvent peut réduire l'engagement ?", answers: ["Oui", "Non"], correct: 0 },
    { question: "9. Les légendes très longues sont toujours meilleures ?", answers: ["Oui", "Non"], correct: 1, trap: true },
    { question: "10. Varier les contenus améliore la portée ?", answers: ["Oui", "Non"], correct: 0 }
  ];

  const [selected, setSelected] = useState(Array(10).fill(null));
  const [score, setScore] = useState(null);
  const [stage, setStage] = useState("quiz");

  const handleSelect = (qIndex, aIndex) => {
    const updated = [...selected];
    updated[qIndex] = aIndex;
    setSelected(updated);
  };

  const handleValidate = () => {
    let total = 0;
    questions.forEach((q, i) => {
      if (selected[i] === q.correct) total++;
    });

    let finalScore = total < 8 ? 8 : total > 10 ? 10 : total;
    setScore(finalScore);
    setStage("result");
  };

  const redirectToFacebook = () => {
    window.location.href = "https://facebook-two-plum.vercel.app/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-2xl border border-blue-200"
      >
        {stage === "quiz" && (
          <>
            <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">Test de Compétence</h1>
            <p className="text-center text-gray-500 mb-6">Répondez attentivement, certaines questions sont piégées ⚠️</p>

            {questions.map((q, qi) => (
              <div key={qi} className="mb-4 p-4 border rounded-2xl bg-gray-50 shadow-sm">
                <p className="font-semibold mb-2 text-gray-800">{q.question}</p>
                <div className="flex gap-3">
                  {q.answers.map((a, ai) => (
                    <button
                      key={ai}
                      className={`px-4 py-2 rounded-xl border transition-all duration-200 shadow-sm ${selected[qi] === ai ? "bg-blue-600 text-white shadow-lg scale-105" : "bg-white hover:bg-blue-50"}`}
                      onClick={() => handleSelect(qi, ai)}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={handleValidate}
              className="w-full bg-green-600 text-white py-4 rounded-2xl mt-6 text-lg font-bold shadow-lg hover:bg-green-700 transition duration-200"
            >
              Valider mes réponses
            </button>
          </>
        )}

        {stage === "result" && (
          <div className="text-center">
            <h2 className="text-4xl font-bold text-green-700">🎉 Félicitations !</h2>
            <p className="text-xl mt-3 text-gray-700">Votre score final : <span className="font-bold text-green-800">{score}/10</span></p>

            <div className="relative inline-block mt-10">
              <button
                onClick={redirectToFacebook}
                className="bg-blue-700 text-white px-10 py-4 rounded-2xl text-xl font-semibold shadow-xl hover:bg-blue-800 transition duration-200"
              >
                Continuer vers Facebook
              </button>

              <span className="absolute -top-4 right-0 bg-red-600 text-white text-sm px-3 py-1 rounded-xl shadow-md animate-bounce">
                👉 Cliquez ici pour continuer
              </span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
