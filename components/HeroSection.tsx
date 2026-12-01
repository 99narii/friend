/**
 * Hero Section 컴포넌트
 * 디자인 스펙: 1st-pipe.com
 * 높이: 데스크톱 1000px, 태블릿 800px, 모바일 650px
 * 배경 이미지만 슬라이드, 텍스트는 고정
 */

"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/Button";
import { SITE_CONFIG } from "@/src/constants/site";

// 배경 이미지 URL
const backgroundImages = [
  "/main.jpg",
  "/main1.jpg",
  "/main2.jpg",
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // IntersectionObserver로 히어로 섹션이 보일 때마다 애니메이션 트리거
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // 히어로 섹션이 보이면 애니메이션 시작
            setAnimationTriggered(true);
          } else {
            // 히어로 섹션이 안 보이면 애니메이션 리셋
            setAnimationTriggered(false);
          }
        });
      },
      { threshold: 0.3 } // 30% 보이면 트리거
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // 텍스트를 단어별로 분리하는 함수
  const renderAnimatedText = (text: string, baseDelay: number = 0) => {
    const words = text.split(" ");
    return (
      <>
        {words.map((word, index) => (
          <span
            key={index}
            className="inline-block"
            style={{
              animationName: animationTriggered ? "wordBounce" : "none",
              animationDuration: "0.6s",
              animationTimingFunction: "ease-out",
              animationFillMode: "forwards",
              animationDelay: `${baseDelay + index * 0.1}s`,
              opacity: 0,
            }}
          >
            {word}
            {index < words.length - 1 && "\u00A0"}
          </span>
        ))}
      </>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden hero-section"
      aria-label="메인 히어로"
    >
      {/* Background Images with Transition */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-gradient-to-br from-[#1e3a8a] to-[#172554] transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/70" />
          </div>
        ))}
      </div>

      {/* Fixed Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="container-custom text-center text-white">
          <div className="space-y-3 md:space-y-4 lg:space-y-6 flex flex-col items-center">
            {/* 경고 아이콘 - 라인 스타일 */}
            <div
              className="relative mb-2 md:mb-2 lg:mb-3"
              style={{
                animationName: animationTriggered ? "iconBounce" : "none",
                animationDuration: "0.8s",
                animationTimingFunction: "ease-out",
                animationFillMode: "forwards",
                opacity: 0,
              }}
            >
              <svg className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* 삼각형 테두리 */}
                <path d="M50 10 L10 85 L90 85 Z" stroke="#FFD700" strokeWidth="3" fill="none"/>
                {/* 느낌표 */}
                <line x1="50" y1="35" x2="50" y2="55" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="50" cy="65" r="2.5" fill="#FFD700"/>
              </svg>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight" style={{ color: '#FFD700', fontWeight: '700' }}>
              {renderAnimatedText("365일 24시, 꽉 막힌 속까지 시원하게!", 0.3)}
            </h1>

            <p className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-normal leading-relaxed" style={{ color: '#FFD700' }}>
              {renderAnimatedText("전 지역 30분 내 긴급 출동 서비스", 1.0)}
            </p>

            {/* 출장비 0원 / 미해결시 0원 강조 배지 */}
            <div className="pt-2 md:pt-4">
              <div
                className="zero-badge"
                style={{
                  animation: animationTriggered
                    ? "badgeStamp 0.7s cubic-bezier(0.2, 1.4, 0.4, 1) 1.9s forwards, badgePulse 1.6s ease-in-out 2.8s infinite"
                    : "none",
                  opacity: 0,
                }}
              >
                <span className="zero-badge-label">출장비</span>
                <strong className="zero-badge-amount">0원!</strong>
                <span className="zero-badge-divider" aria-hidden="true" />
                <span className="zero-badge-label">미해결시</span>
                <strong className="zero-badge-amount">0원!</strong>
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
            {backgroundImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`슬라이드 ${index + 1}로 이동`}
                aria-current={index === currentSlide}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 단어별 바운스 애니메이션 */}
      <style jsx>{`
        .hero-section {
          height: calc(100vh - 71px); /* 모바일 헤더 높이 71px */
        }

        @media (min-width: 768px) {
          .hero-section {
            height: calc(100vh - 70px); /* PC 스크롤 후 헤더 높이 70px (평균값 사용) */
          }
        }

        @keyframes iconBounce {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(50px);
          }
          50% {
            transform: scale(1.1) translateY(-10px);
          }
          70% {
            transform: scale(0.95) translateY(5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .zero-badge {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: baseline;
          gap: 0.4em;
          padding: 0.45em 1.1em;
          border: 2px solid #ffd700;
          border-radius: 9999px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35);
          font-size: 1rem;
          line-height: 1.2;
          white-space: nowrap;
        }

        .zero-badge-divider {
          align-self: center;
          width: 2px;
          height: 1.1em;
          margin: 0 0.3em;
          background: rgba(255, 215, 0, 0.7);
          border-radius: 1px;
        }

        @media (min-width: 400px) {
          .zero-badge { font-size: 1.15rem; }
        }

        @media (min-width: 768px) {
          .zero-badge { font-size: 1.5rem; }
        }

        @media (min-width: 1280px) {
          .zero-badge { font-size: 1.9rem; }
        }

        .zero-badge-label {
          color: #ffffff;
          font-weight: 700;
        }

        .zero-badge-amount {
          color: #ffd700;
          font-size: 1.35em;
          font-weight: 900;
          text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
        }

        /* 반짝이는 빛 지나가는 효과 */
        .zero-badge::after {
          content: "";
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            transparent 0%,
            rgba(255, 255, 255, 0.55) 50%,
            transparent 100%
          );
          transform: skewX(-20deg);
          animation: badgeShine 2.8s ease-in-out 2.6s infinite;
        }

        @keyframes badgeStamp {
          0% {
            opacity: 0;
            transform: scale(2.2) rotate(-8deg);
          }
          60% {
            opacity: 1;
            transform: scale(0.9) rotate(2deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0);
          }
        }

        @keyframes badgePulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.6), 0 8px 24px rgba(0, 0, 0, 0.35);
          }
          50% {
            transform: scale(1.07);
            box-shadow: 0 0 0 10px rgba(255, 215, 0, 0), 0 8px 28px rgba(59, 130, 246, 0.7);
          }
        }

        @keyframes badgeShine {
          0% { left: -75%; }
          40%, 100% { left: 125%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .zero-badge {
            animation: none !important;
            opacity: 1 !important;
          }
          .zero-badge::after {
            animation: none;
            display: none;
          }
        }

        @keyframes wordBounce {
          0% {
            opacity: 0;
            transform: translateY(50px);
          }
          50% {
            transform: translateY(-10px);
          }
          70% {
            transform: translateY(5px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
