"use client";

import { useState } from "react";

export default function CreateAppPage() {
  const [jsonInput, setJsonInput] = useState("");
  const [parsedSchema, setParsedSchema] = useState<any>(null);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    try {
      const parsed = JSON.parse(jsonInput);

      await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appName: "Dynamic App",
          schemaJSON: parsed,
        }),
      });

      setParsedSchema(parsed);
      setError("");

      localStorage.setItem(
        "dynamicSchema",
        JSON.stringify(parsed)
      );
    } catch (err) {
      setError("Invalid JSON format");
      setParsedSchema(null);
    }
  };

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">
        Create App
      </h1>

      <textarea
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        placeholder="Paste JSON schema here..."
        className="w-full h-80 p-4 rounded-xl border"
      />

      {error && (
        <p className="text-red-500 mt-4">
          {error}
        </p>
      )}

      <button
        onClick={handleGenerate}
        className="mt-6 px-6 py-3 bg-black text-white rounded-xl"
      >
        Generate App
      </button>

      {parsedSchema && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">
            Schema Parsed Successfully
          </h2>

          <pre className="overflow-auto">
            {JSON.stringify(parsedSchema, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}