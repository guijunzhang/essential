"use client";

import { useState, useRef, useEffect } from "react";

export default function EssentialsOS() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Temporary indicator for the main page
  if (isAuthenticated) {
    return (
      <main className="bg-black text-green-500 min-h-screen font-mono p-6">
        <h1 className="text-2xl mb-4 font-bold">admin@essentials:~$ <span className="animate-pulse">_</span></h1>
        <p className="text-gray-300">System initialized successfully.</p>
        <p className="text-gray-300 mt-2">Welcome to the Essentials Main Page.</p>
      </main>
    );
  }

  return <TerminalLogin onLogin={() => setIsAuthenticated(true)} />;
}

function TerminalLogin({ onLogin }: { onLogin: () => void }) {
  const [step, setStep] = useState<"username" | "password">("username");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const userRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);

  // --- NEW BOOT ANIMATION LOGIC ---
  const fullIntro = "Essentials 0.1.0-alpha\n\nOh Thou eternal one\nLight of the midday sun\nOur source and end\nWith thine untiring eye\nGuard Theta Delta Chi\nWith wisdom from on high\nHer councils lend.\n\n";
  const [displayedIntro, setDisplayedIntro] = useState("");
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setDisplayedIntro(fullIntro.slice(0, i + 1));
      i++;
      if (i === fullIntro.length) {
        clearInterval(typingInterval);
        setIsBooting(false); // Animation finished, unlock the login prompt
      }
    }, 50);

    // --- NEW SKIP LOGIC ---
    const handleSkip = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        clearInterval(typingInterval);
        setDisplayedIntro(fullIntro);
        setIsBooting(false);
      }
    };

    // Listen for any keypress on the window during boot
    window.addEventListener("keydown", handleSkip);

    return () => {
      clearInterval(typingInterval);
      window.removeEventListener("keydown", handleSkip);
    };
  }, [fullIntro]);
  // --------------------------------

  // Automatically focus the correct input based on the current step
  useEffect(() => {
    if (step === "username") {
      userRef.current?.focus();
    } else {
      passRef.current?.focus();
    }
  }, [step]);

  // Handle clicking anywhere on the background to refocus the terminal
  const handleTerminalClick = () => {
    if (step === "username") userRef.current?.focus();
    if (step === "password") passRef.current?.focus();
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() !== "") {
      setStep("password");
    }
  };

  const handlePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded credentials check
    if (username === "admin" && password === "password") {
      onLogin();
    } else {
      setError(true);
      setStep("username");
      setUsername("");
      setPassword("");
    }
  };

  return (
    <main 
      className="bg-black text-gray-300 min-h-screen font-mono p-4 sm:p-6 text-sm sm:text-base cursor-text selection:bg-gray-700"
      onClick={handleTerminalClick}
    >
      <div className="mb-4 whitespace-pre-wrap min-h-[14rem]">
        {displayedIntro}
        {/* Shows a solid cursor block while booting to look authentic */}
        {isBooting && <span className="bg-gray-300 text-black">_</span>}
      </div>

      {!isBooting && (
        <>
          {error && (
            <div className="mb-4 text-gray-300">
              <p>Login incorrect</p>
              <br />
            </div>
          )}

          <div className="flex flex-col gap-1">
            {/* Username Input Line */}
            {step === "username" && (
              <form onSubmit={handleUserSubmit} className="flex gap-2">
                <span>login:</span>
                <input
                  ref={userRef}
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-gray-300"
                  spellCheck="false"
                  autoComplete="off"
                />
              </form>
            )}

            {/* Show username as plain text once submitted */}
            {step === "password" && (
              <div className="flex gap-2 mb-1">
                <span>login:</span>
                <span className="text-gray-500">{username}</span>
              </div>
            )}

            {/* Password Input Line with Underscore Masking */}
            {step === "password" && (
              <form onSubmit={handlePassSubmit} className="flex gap-2 relative">
                <span>Password:</span>
                <div className="relative flex-1">
                  {/* Visual Overlay: Renders the underscores and a blinking cursor */}
                  <span className="absolute left-0 top-0 text-gray-300 pointer-events-none">
                    {"_".repeat(password.length)}
                    <span className="animate-pulse bg-gray-300 text-black ml-[1px]">_</span>
                  </span>
                  
                  {/* Actual Input: Completely invisible but captures the typing */}
                  <input
                    ref={passRef}
                    type="text" // Changed to text so length tracks perfectly, it remains invisible
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent outline-none text-transparent caret-transparent"
                    spellCheck="false"
                    autoComplete="off"
                  />
                </div>
              </form>
            )}
          </div>
        </>
      )}
    </main>
  );
}