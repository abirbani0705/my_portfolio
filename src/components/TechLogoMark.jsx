import React from "react";

/**
 * Recognizable SVG Logo Marks for Technologies in Abir's Stack
 */
export default function TechLogoMark({ id }) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#3776AB" d="M11.9 2c-3.8 0-3.6 1.6-3.6 1.6v1.7h3.7v.6H6.9S4 5.6 4 9.5s2.5 3.8 2.5 3.8H8v-1.8s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.2V3.9S17.3 2 11.9 2Zm-2 1.1a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z" />
          <path fill="#FFD43B" d="M12.1 22c3.8 0 3.6-1.6 3.6-1.6v-1.7H12v-.6h5.1s2.9.3 2.9-3.6-2.5-3.8-2.5-3.8H16v1.8s.1 2.5-2.4 2.5H9.4s-2.3 0-2.3 2.2v2.9S6.7 22 12.1 22Zm2-1.1a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#EA2D2E" d="M9.5 17.5s-1 .6.7.8c2.1.2 3.2.2 5.5-.2 0 0 .6.4 1.5.7-5.3 2.3-12-.1-7.7-1.3Zm-.6-2.3s-1.1.8.6 1c2.2.2 4 .2 7-.4 0 0 .4.4 1.1.7-6.3 1.8-13.3.1-8.7-1.3Z" />
          <path fill="#5382A1" d="M13.3 11.7c1.3 1.5-.3 2.8-.3 2.8s3.3-1.7 1.8-3.8c-1.4-1.9-2.5-2.9 3.3-6.2 0 0-9.1 2.3-4.8 7.2Z" />
          <path fill="#EA2D2E" d="M19.5 19.6s.7.6-.8 1.1c-2.8.8-11.8 1.1-14.3 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-1-.7-6.3 1.4-2.7 2 9.7 1.6 17.7-.7 15.7-2Z" />
          <path fill="#5382A1" d="M10 13s-4.7 1.1-1.7 1.5c1.3.2 3.8.1 6.2-.1 1.9-.2 3.9-.5 3.9-.5s-.7.3-1.2.6c-4.8 1.3-14 .7-11.4-.6 2.2-1.1 4.2-.9 4.2-.9Z" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 12 12)" />
        </svg>
      );
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#6DB33F" d="M20.2 3.8c-.4 1.3-1 2.4-1.8 3.2A9.5 9.5 0 0 0 4.8 18.6l-.3.3c3.9 3.6 10.2 3.4 13.8-.7 2.8-3.1 3.2-9.5 1.9-14.4Z" />
          <path fill="#FFF" d="M8.4 17.6c3.5.3 6.9-1.5 8.2-4.8-2.3 2-5.4 2.9-8.8 2.6 2.4-1.3 4.6-3.2 5.9-5.8-1.7 2.2-4.1 3.7-6.7 4.4-.2 1.2.3 2.5 1.4 3.6Z" />
        </svg>
      );
    case "symfony":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1A1A1A" />
          <path fill="#FFF" d="M14.7 6.8c-1.3 0-2.1 1-2.5 2.7l-.5 2.1h2v1.2h-2.3l-.7 3.1c-.5 2.1-1.4 3.1-3 3.1-1 0-1.7-.5-1.7-1.2 0-.5.4-.9.9-.9.5 0 .8.3.9.8.5 0 .9-.7 1.2-2l.6-2.9H8v-1.2h2l.5-2.1c.5-2.3 1.7-3.9 4.1-3.9 1.2 0 2 .6 2 1.4 0 .6-.4 1-.9 1-.5 0-.8-.3-.9-.8-.1-.2-.1-.4-.1-.4Z" />
        </svg>
      );
    case "flask":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-5 0v5.5L5.2 17a2.2 2.2 0 0 0 1.9 3.3h9.8A2.2 2.2 0 0 0 18.8 17L14 8.5V3" />
          <path fill="#E98F9F" d="M7.3 15.5h9.4l1.1 2a1.2 1.2 0 0 1-1 1.8H7.2a1.2 1.2 0 0 1-1-1.8l1.1-2Z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#2496ED" d="M13 7h2.5v2.3H13V7Zm-3 0h2.5v2.3H10V7Zm-3 0h2.5v2.3H7V7Zm-3 3h2.5v2.3H4V10Zm3 0h2.5v2.3H7V10Zm3 0h2.5v2.3H10V10Zm3 0h2.5v2.3H13V10Zm-3-6h2.5v2.3H10V4Zm10.7 7.1c-.4-.3-1.4-.4-2.1-.2-.2-1-.9-1.8-.9-1.8s-.8.9-.6 2.1c-.4.2-1.1.4-2 .4H2.3c-.2 2.6.8 6.4 5.7 6.4 4.8 0 8.5-2.2 10.2-6.1.7 0 2.2 0 3-1.4 0 0-.2-.2-.5-.4Z" />
        </svg>
      );
    case "vmware":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <rect x="3" y="3" width="11" height="11" rx="2.5" fill="none" stroke="#F38B00" strokeWidth="2.4" />
          <rect x="10" y="10" width="11" height="11" rx="2.5" fill="none" stroke="#0091DA" strokeWidth="2.4" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#1E1E1E" d="M12 2.5c-2.6 0-4.2 2.1-4.2 5.2 0 1.8-.5 3.1-1.3 4.3-.9 1.4-1.5 2.7-1.5 4.2 0 2.6 2.1 4.6 7 4.6s7-2 7-4.6c0-1.5-.6-2.8-1.5-4.2-.8-1.2-1.3-2.5-1.3-4.3 0-3.1-1.6-5.2-4.2-5.2Z" />
          <ellipse cx="12" cy="15.3" rx="3.8" ry="4.1" fill="#FFF" />
          <path fill="#FCC624" d="M9.6 8.3c0-.3 1.1-.6 2.4-.6s2.4.3 2.4.6c0 .6-1.1 1.4-2.4 1.4s-2.4-.8-2.4-1.4Z" />
          <ellipse cx="8.2" cy="20.4" rx="2.1" ry="1.1" fill="#FCC624" />
          <ellipse cx="15.8" cy="20.4" rx="2.1" ry="1.1" fill="#FCC624" />
        </svg>
      );
    case "nginx":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#009639" />
          <path fill="#FFF" d="M8.5 16.5v-9h1.8l3.7 5.6V7.5h1.6v9h-1.8l-3.7-5.6v5.6H8.5Z" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#00758F" d="M19.8 16.5c-1-.1-1.9.1-2.6.4-.2 0-.5-.1-.7-.2 1.2-1.1 2-2.6 2.1-4.3.2-2.8-1.4-5.7-4-6.9-1.7-.8-3.8-.7-5.4.3-.4-.3-.9-.7-1.4-.8-.3 0-.6.1-.7.3-.1.2.1.5.3.7.4.3.9.7 1.2 1.1-1.3 1.4-1.8 3.4-1.3 5.2.3 1.1 1 2.1 1.9 2.7-.2.4-.3.9-.3 1.4 0 .2.2.4.4.4.3 0 .5-.2.5-.5 0-.4.1-.8.3-1.1.8.4 1.7.6 2.6.6 1 0 2-.3 2.8-.8.4.4.9.7 1.5.9 1 .3 2.1.2 3-.2.3-.1.4-.4.3-.6-.1-.2-.3-.1-.2-.1Z" />
          <circle cx="15" cy="9.5" r="1" fill="#F29111" />
        </svg>
      );
    case "oracle":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <rect x="2.5" y="7" width="19" height="10" rx="5" fill="none" stroke="#F80000" strokeWidth="2.8" />
        </svg>
      );
    case "prometheus":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#E6522C" />
          <path fill="#FFF" d="M12 5.2c-.5 1.8-2.3 2.9-2.3 5 0 1.4.8 2.4 1.6 3.1H9.2v1.6h5.6v-1.6h-2.1c.9-.7 1.6-1.7 1.6-3.1 0-2.1-1.8-3.2-2.3-5ZM9.6 16.2h4.8v1.5H9.6v-1.5Z" />
        </svg>
      );
    case "grafana":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#F46800" d="M19.8 11.2c-.2-.9-.6-1.8-1.2-2.5l1-1.2-1.5-1.5-1.1 1c-.8-.6-1.7-1-2.7-1.1V4.4h-2v1.5c-1 .1-1.9.5-2.7 1.1L8.5 6 7 7.5l1 1.1c-.6.8-1 1.7-1.1 2.7H5.4v2h1.5c.2 1 .6 1.9 1.2 2.7l-1 1.1 1.5 1.5 1.1-1c.8.6 1.7 1 2.7 1.1v1.5h2v-1.5c1-.2 1.9-.6 2.7-1.2l1.1 1 1.5-1.5-1-1.1c.6-.8 1-1.7 1.1-2.7h1.5v-2h-1.5Zm-6.8 5.2a4.4 4.4 0 1 1 0-8.8 4.4 4.4 0 0 1 0 8.8Z" />
        </svg>
      );
    case "wireshark":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#1679A7" />
          <path fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4.5 16.5h4.2c.6-5.2 3.1-8.5 6.8-9.5-1.4 3.1-1.6 6.3-.3 9.5h4.3" />
        </svg>
      );
    case "kali":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#367BF0" d="M4 17c3.5-4.8 7-8.2 14.5-9.5-3.2 2.3-4.6 4.7-4.5 7.5 1.8-.4 3.4.3 4.8 1.5-3.2-.6-5.7.2-7.8 2.2-1.8-1.4-4-1.8-7-.7Z" />
        </svg>
      );
    case "pfsense":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <path fill="#212121" d="M12 2.5L4 5.8v5.7c0 5 3.4 9.2 8 10.5 4.6-1.3 8-5.5 8-10.5V5.8L12 2.5Z" />
          <path fill="#EABBCB" d="M8.5 9h7v2.4h-4.4v1.7h3.6v2.2h-3.6V18H8.5V9Z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path fill="#1E1E1E" d="M10.8 17.2c0 1.4-.8 2.1-2 2.1-.9 0-1.5-.4-1.9-1l1.1-.7c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-4.6h1.3v4.5Zm4.8.3c.5.7 1 1 1.8 1 .7 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.7.3 2.2 1.2l-1.2.8c-.3-.5-.5-.7-1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.2-2.6 2.2-1.4 0-2.4-.7-2.9-1.6l1.2-.8Z" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <text x="12" y="14.4" textAnchor="middle" fontFamily="sans-serif" fontSize="7.4" fontWeight="800" fill="#FFF">
            php
          </text>
        </svg>
      );
    case "illustrator":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#330000" />
          <text x="12" y="15.5" textAnchor="middle" fontFamily="sans-serif" fontSize="9.5" fontWeight="800" fill="#FF9A00">
            Ai
          </text>
        </svg>
      );
    case "photoshop":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg-logo" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36" />
          <text x="12" y="15.5" textAnchor="middle" fontFamily="sans-serif" fontSize="9.5" fontWeight="800" fill="#31A8FF">
            Ps
          </text>
        </svg>
      );
    default:
      return null;
  }
}
