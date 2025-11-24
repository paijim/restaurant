export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      {/* Spinner animé */}
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-purple-600 border-solid mb-6"></div>
      
      {/* Texte d’attente */}
      <p className="text-lg text-gray-600">Chargement de l’actualité en cours...</p>
    </div>
  );
}
