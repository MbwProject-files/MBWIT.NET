import React, { useEffect, useRef } from 'react';

const DomainSearchAnimation = () => {
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const searchBarRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let particlesArray = [];

    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      update() {
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    function initParticles() {
      particlesArray = [];
      let numberOfParticles = (canvas.height * canvas.width) / 9000;
      for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.2) - 0.1;
        let directionY = (Math.random() * 0.2) - 0.1;
        let color = 'rgba(59, 130, 246, 0.3)';
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
      }
    }

    function connectParticles() {
      let opacityValue = 1;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                         ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
          if (distance < (canvas.width / 7) * (canvas.height / 7)) {
            opacityValue = 1 - (distance / 20000);
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacityValue * 0.2})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connectParticles();
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    // Typing Animation
    const textElement = textRef.current;
    const searchBar = searchBarRef.current;
    const domains = [
      "www.mybrand.net",
      "www.mybrand.org",
      "www.mybrand.in",
      "www.mybrand.com"
    ];
    const typingSpeed = 100;
    const deletingSpeed = 60;
    const waitAfterTyping = 1000;
    const waitAfterSuccess = 3000;

    let domainIndex = 0;
    let animationRunning = true;

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function typeText(text) {
      if (!animationRunning) return;
      for (let i = 0; i < text.length; i++) {
        if (!animationRunning) return;
        textElement.textContent += text.charAt(i);
        await sleep(typingSpeed);
      }
    }

    async function deleteText() {
      if (!animationRunning) return;
      const text = textElement.textContent;
      for (let i = text.length; i > 0; i--) {
        if (!animationRunning) return;
        textElement.textContent = text.substring(0, i - 1);
        await sleep(deletingSpeed);
      }
    }

    async function runDomainLoop() {
      while (animationRunning) {
        const currentDomain = domains[domainIndex];

        await typeText(currentDomain);
        await sleep(waitAfterTyping);

        if (currentDomain === "www.mybrand.com") {
          searchBar.classList.remove('domain-search-glowing');
          searchBar.classList.add('domain-search-success');
          await sleep(waitAfterSuccess);

          searchBar.classList.remove('domain-search-success');
          searchBar.classList.add('domain-search-glowing');
        } else {
          await sleep(500);
        }

        await deleteText();
        await sleep(500);

        domainIndex = (domainIndex + 1) % domains.length;
      }
    }

    runDomainLoop();

    return () => {
      animationRunning = false;
    };
  }, []);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #020617, #0f172a, #1e293b)' }}>
      <style>{`
        #particle-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 10;
        }

        .domain-search-bar {
          background-color: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: box-shadow 0.5s ease, border-color 0.5s ease;
          box-shadow: 0 0 15px 5px rgba(59, 130, 246, 0.4);
        }

        .domain-search-glowing {
          box-shadow: 0 0 25px 10px rgba(59, 130, 246, 0.6);
        }

        .domain-search-success {
          border-color: #22c55e !important;
          box-shadow: 0 0 25px 10px rgba(34, 197, 94, 0.6) !important;
        }

        #domain-search-text {
          color: #e5e7eb;
          transition: color 0.5s ease;
        }

        .domain-search-success #domain-search-text {
          color: #22c55e;
        }

        #domain-search-text::after {
          content: '|';
          animation: blink 1s infinite;
          color: #9ca3af;
        }

        .domain-search-success #domain-search-text::after {
          animation: none;
          content: '';
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .tick-container {
          position: absolute;
          right: 1.25rem;
          top: 50%;
          transform: translateY(-50%) scale(0);
          width: 28px;
          height: 28px;
          opacity: 0;
          transition: transform 0.3s ease-out, opacity 0.3s ease-out;
        }

        .domain-search-success .tick-container {
          transform: translateY(-50%) scale(1);
          opacity: 1;
          transition-delay: 0.5s;
        }

        .tick-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke: #22c55e;
          animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
        }

        .tick-check {
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          stroke: #22c55e;
          animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 1.2s forwards;
        }

        @keyframes stroke {
          100% {
            stroke-dashoffset: 0;
          }
        }

        .search-icon {
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .domain-search-success .search-icon {
          opacity: 0;
          transform: scale(0);
        }
      `}</style>

      <canvas ref={canvasRef} id="particle-canvas" />

      <div className="relative z-20 flex flex-col items-center justify-center h-full p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 drop-shadow-lg">
          Find & Secure Your Perfect Domain
        </h2>

        <div
          ref={searchBarRef}
          className="domain-search-bar domain-search-glowing w-full max-w-xl h-14 rounded-full p-4 flex items-center relative shadow-lg"
        >
          <div className="search-icon absolute right-5 top-1/2 -translate-y-1/2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>

          <div className="tick-container">
            <svg className="tick-svg w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="tick-circle" cx="26" cy="26" r="25" fill="none" strokeWidth="4" />
              <path className="tick-check" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>

          <span ref={textRef} id="domain-search-text" className="text-lg md:text-xl ml-4 font-medium tracking-wider"></span>
        </div>
      </div>
    </div>
  );
};

export default DomainSearchAnimation;
