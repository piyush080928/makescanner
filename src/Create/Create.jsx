import React, { useState, useMemo } from "react";

const BASE_API = "https://api.qrserver.com/v1/create-qr-code/?";

export default function Create({ addQR, user }) {
  const [type, setType] = useState("url");
  const [input, setInput] = useState("");
  const [size, setSize] = useState(300);
  const [label, setLabel] = useState("");
  const [generatedAt, setGeneratedAt] = useState(null);

  const payload = useMemo(() => {
    if (!input || !input.trim()) return "";
    switch (type) {
      case "url":
        return input.trim();
      case "phone":
        return `tel:${input.trim()}`;
      case "email":
        return `mailto:${input.trim()}`;
      case "text":
      default:
        return input.trim();
    }
  }, [type, input]);

  const qrSrc = useMemo(() => {
    if (!payload) return "";
    const params = new URLSearchParams({
      data: payload,
      size: `${size}x${size}`,
    });
    return `${BASE_API}${params.toString()}`;
  }, [payload, size]);

  function handleGenerate(e) {
    e.preventDefault();

    if (!payload) {
      alert("Please enter data to generate QR.");
      return;
    }

    const currentUser = user || JSON.parse(localStorage.getItem("qr-user"));
    if (!currentUser || !currentUser.email) {
      alert("Please login first.");
      return;
    }

    setGeneratedAt(Date.now());

    const qrObj = {
      id: Date.now().toString(),
      label: label || payload,
      payload,
      size,
      owner: currentUser.email,
      url: qrSrc + "&format=png",
      createdAt: new Date().toLocaleString(),
    };

    if (typeof addQR === "function") {
      addQR(qrObj);
    }

    alert("QR Created Successfully!");
  }

  function handleDownload() {
    if (!qrSrc) return;
    const link = document.createElement("a");
    link.href = qrSrc + "&format=png";
    link.download = `${label || "qr_code"}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function handleShare() {
    if (!qrSrc) return;
    const shareUrl = qrSrc + "&format=png";

    if (navigator.share) {
      navigator
        .share({
          title: label || "QR Code",
          text: "Scan this QR",
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert("QR link copied.");
      });
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl font-semibold mb-6 text-center sm:text-left">
        Create QR Code
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
        {/* Form */}
        <form
          onSubmit={handleGenerate}
          className="space-y-4 bg-white p-5 sm:p-6 rounded-lg shadow"
        >
          <div>
            <label className="text-sm">Label (optional)</label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="mt-1 block w-full px-4 py-2 bg-gray-50 border rounded-lg"
              placeholder="My Event QR"
            />
          </div>

          <div>
            <label className="text-sm">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1 block w-full px-4 py-2 bg-gray-50 border rounded-lg"
            >
              <option value="url">URL</option>
              <option value="text">Text</option>
              <option value="phone">Phone</option>
              <option value="email">Email</option>
            </select>
          </div>

          <div>
            <label className="text-sm">
              {type === "url"
                ? "Website URL"
                : type === "phone"
                ? "Phone number"
                : type === "email"
                ? "Email address"
                : "Text"}
            </label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="mt-1 block w-full px-4 py-2 bg-gray-50 border rounded-lg"
              placeholder={
                type === "url"
                  ? "https://example.com"
                  : type === "phone"
                  ? "+919876543210"
                  : type === "email"
                  ? "name@example.com"
                  : "Write text"
              }
            />
          </div>

          <div>
            <label className="text-sm">Size (100–2000)</label>
            <input
              value={size}
              type="number"
              min="100"
              max="2000"
              onChange={(e) => setSize(Number(e.target.value))}
              className="mt-1 block w-40 px-4 py-2 bg-gray-50 border rounded-lg"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2 bg-blue-600 text-white rounded-lg"
            >
              Generate
            </button>
            <button
              type="button"
              onClick={() => {
                setInput("");
                setLabel("");
                setGeneratedAt(null);
              }}
              className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded-lg"
            >
              Reset
            </button>
          </div>
        </form>

        {/* Preview */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-full p-5 sm:p-6 bg-white rounded-lg shadow flex flex-col items-center">
            <h3 className="text-lg font-medium mb-3">Preview</h3>

            {!qrSrc ? (
              <div className="w-full h-64 flex items-center justify-center bg-gray-100 rounded">
                <p className="text-gray-400">QR will appear here</p>
              </div>
            ) : (
              <div className="flex flex-col items-center w-full">
                <img
                  src={qrSrc + "&format=png"}
                  className="w-48 h-48 sm:w-64 sm:h-64 bg-white p-2 rounded object-contain"
                />
                <p className="mt-3 text-sm text-gray-500 text-center px-2">
                  {label || (payload ? payload.substring(0, 50) : "")}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full sm:w-auto">
                  <button
                    onClick={handleDownload}
                    className="w-full sm:w-auto px-4 py-2 bg-gray-800 text-white rounded"
                  >
                    Download
                  </button>
                  <button
                    onClick={handleShare}
                    className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded"
                  >
                    Share
                  </button>
                </div>

                {generatedAt && (
                  <p className="mt-2 text-xs text-gray-400">
                    Generated: {new Date(generatedAt).toLocaleString()}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
