
/*import React from "react";
import clsx from "clsx";

const AnalysisResult = ({ result, darkMode }) => {
  const { score, matched, missing, extractedText } = result;

  return (
    <div
      className={clsx(
        "mt-6 p-6 rounded-2xl shadow-inner space-y-4",
        darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-gray-900"
      )}
    >
      <div className="flex justify-between items-center pb-2 border-b-2">
        <h2 className="text-2xl font-bold">Analysis Score</h2>
        <span
          className={clsx(
            "text-3xl font-extrabold",
            score >= 70 ? "text-green-500" : score >= 40 ? "text-yellow-500" : "text-red-500"
          )}
        >
          {score}%
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2 text-green-500">
          Matched Keywords ({matched.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {matched.length > 0 ? (
            matched.map((keyword, index) => (
              <span
                key={index}
                className="bg-green-200 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
              >
                {keyword}
              </span>
            ))
          ) : (
            <p className="text-sm italic">No matched keywords found.</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2 text-red-500">
          Missing Keywords ({missing.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {missing.length > 0 ? (
            missing.map((keyword, index) => (
              <span
                key={index}
                className="bg-red-200 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
              >
                {keyword}
              </span>
            ))
          ) : (
            <p className="text-sm italic">No missing keywords found. 🎉</p>
          )}
        </div>
      </div>
      {missing.length > 0 && (
        <div 
          className={clsx(
            "p-4 rounded-lg border-l-4",
            darkMode ? "bg-blue-900 border-blue-500" : "bg-blue-100 border-blue-500"
          )}
        >
          <h3 className="text-lg font-bold flex items-center mb-2">
            <span role="img" aria-label="suggestion-icon" className="mr-2 text-xl">💡</span>
            Suggestions from ATS
          </h3>
          <p className="mb-2 text-sm">
            Consider emphasizing or including these keywords from the job description to improve your score:
          </p>
          <div className="flex flex-wrap gap-2">
            {missing.map((keyword, index) => (
              <span
                key={index}
                className={clsx(
                  "font-medium px-3 py-1 rounded-md text-sm",
                  darkMode ? "bg-blue-500 text-white" : "bg-blue-600 text-white"
                )}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="pt-4 border-t-2">
        <h3 className="text-xl font-semibold mb-2">Extracted Resume Text</h3>
        <pre
          className={clsx(
            "whitespace-pre-wrap p-4 rounded-lg text-sm",
            darkMode ? "bg-gray-800" : "bg-white"
          )}
        >
          {extractedText}
        </pre>
      </div>
    </div>
  );
};

export default AnalysisResult;
*/
import React from "react";
import clsx from "clsx";

const AnalysisResult = ({ result, darkMode }) => {
  // Check if the result object is valid before destructuring
  if (!result) {
    return null; // or return a loading indicator, or a placeholder
  }
  
  // Destructure properties only if `result` is defined
  const { score, matched, missing, extractedText } = result;

  return (
    <div
      className={clsx(
        "mt-6 p-6 rounded-2xl shadow-inner space-y-4",
        darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-gray-900"
      )}
    >
      <div className="flex justify-between items-center pb-2 border-b-2">
        <h2 className="text-2xl font-bold">Analysis Score</h2>
        <span
          className={clsx(
            "text-3xl font-extrabold",
            score >= 70 ? "text-green-500" : score >= 40 ? "text-yellow-500" : "text-red-500"
          )}
        >
          {score}%
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2 text-green-500">
          Matched Keywords ({matched.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {matched.length > 0 ? (
            matched.map((keyword, index) => (
              <span
                key={index}
                className="bg-green-200 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
              >
                {keyword}
              </span>
            ))
          ) : (
            <p className="text-sm italic">No matched keywords found.</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-2 text-red-500">
          Missing Keywords ({missing.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {missing.length > 0 ? (
            missing.map((keyword, index) => (
              <span
                key={index}
                className="bg-red-200 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
              >
                {keyword}
              </span>
            ))
          ) : (
            <p className="text-sm italic">No missing keywords found. 🎉</p>
          )}
        </div>
      </div>
      {missing.length > 0 && (
        <div
          className={clsx(
            "p-4 rounded-lg border-l-4",
            darkMode ? "bg-blue-900 border-blue-500" : "bg-blue-100 border-blue-500"
          )}
        >
          <h3 className="text-lg font-bold flex items-center mb-2">
            <span role="img" aria-label="suggestion-icon" className="mr-2 text-xl">💡</span>
            Suggestions from ATS
          </h3>
          <p className="mb-2 text-sm">
            Consider emphasizing or including these keywords from the job description to improve your score:
          </p>
          <div className="flex flex-wrap gap-2">
            {missing.map((keyword, index) => (
              <span
                key={index}
                className={clsx(
                  "font-medium px-3 py-1 rounded-md text-sm",
                  darkMode ? "bg-blue-500 text-white" : "bg-blue-600 text-white"
                )}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="pt-4 border-t-2">
        <h3 className="text-xl font-semibold mb-2">Extracted Resume Text</h3>
        <pre
          className={clsx(
            "whitespace-pre-wrap p-4 rounded-lg text-sm",
            darkMode ? "bg-gray-800" : "bg-white"
          )}
        >
          {extractedText}
        </pre>
      </div>
    </div>
  );
};

export default AnalysisResult;