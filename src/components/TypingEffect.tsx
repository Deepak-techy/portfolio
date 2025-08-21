import { useState, useEffect } from "react";

const TypingEffect = () => {
  const roles = [
    "Full Stack Web Developer",
    "Front-end Developer",
    "Back-end Developer"
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    const handleTyping = () => {
      if (isDeleting) {
        if (charIndex > 0) {
          setText(currentRole.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        if (charIndex < currentRole.length) {
          setText(currentRole.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        } else {
          // Once the word is fully typed, wait a second then start deleting
          setTimeout(() => setIsDeleting(true), 1000);
          return;
        }
      }
    };

    const timeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <span className="font-semibold text-white">
      <span className="text-blue-400">{text}</span>
      <span className="blinking-cursor">|</span>
    </span>
  );
};

export default TypingEffect;
