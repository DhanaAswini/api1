import { useState } from "react";

export default function PrefixChecker() {
  const [keywords, setKeywords] = useState("");
  const [result, setResult] = useState([]);

  function getHalfPrefix(username) {
    const pre = Math.ceil(username.length / 2);
    return username.slice(0, pre);
  }

  async function checkPrefixes() {
    const res = await fetch(`http://jsonplaceholder.typicode.com/users`);
    const data = await res.json();

    const keywordList = keywords.split(",").map((k) => k.trim());

    const newResults = keywordList.map((kw) => {
      const foundUser = data.find(
        (user) => user.username.toLowerCase() === kw.toLowerCase()
      );

      if (foundUser) {
        return {
          keyword: kw,
          status: "found",
          prefix: getHalfPrefix(foundUser.username),
        };
      } else {
        return {
          keyword: kw,
          status: "not_found",
          prefix: "-",
        };
      }
    });
    setResult(newResults);
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl text-white font-bold mb-4">Prefix Checker</h1>
      <div className="flex gap-2">
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="Enter keywords, e.g. bonfire,bool"
          className="border p-2 rounded w-full"
        />
        <button
          onClick={checkPrefixes}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Check
        </button>
      </div>
      <table className="mt-6 w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Keyword</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Prefix</th>
          </tr>
        </thead>
        <tbody>
          {result.map((r, i) => (
            <tr key={i}>
              <td className="border p-2 text-white">{r.keyword}</td>
              <td
                className={`border p-2 ${
                  r.status === "found" ? "text-green-600" : "text-red-600"
                }`}
              >
                {r.status}
              </td>
              <td className="border p-2 text-white">{r.prefix}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
