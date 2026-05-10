import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface CardData {
  id: number;
  name: string;
  logo: string;
  category: string;
  description: string;
  website: string;
}

const DESKTOP_CARD_WIDTH = 280;
const DESKTOP_CARD_HEIGHT = 340;
const DESKTOP_CARD_GAP = 16;
const MOBILE_CARD_WIDTH = 280;
const MOBILE_CARD_HEIGHT = 320;
const ANIMATION_DURATION = 500;
const AUTO_PLAY_INTERVAL = 3000;

const DATA: CardData[] = [
  { id: 1, name: 'Figma', logo: '/src/assets/logos/figma.svg', category: 'SaaS', description: '让设计在云端实时共生的先行者。以极致的矢量表现和丝滑的多人在线协同，模糊了工具与创作空间的边界。', website: 'https://www.figma.com' },
  { id: 2, name: 'Linear', logo: '/src/assets/logos/linear.svg', category: 'SaaS', description: '为软件团队而生的项目管理工具，却有着不输消费级产品的克制美学。每一次快捷键、每一帧微动效都经过精心编排。', website: 'https://linear.app' },
  { id: 3, name: 'Stripe', logo: '/src/assets/logos/stripe.svg', category: 'Fintech', description: '开发者心中支付基础设施的“黄金标准”。极优雅的 API 设计与清晰果敢的文档界面，将金融复杂度降解为纯粹的简洁。', website: 'https://stripe.com' },
  { id: 4, name: 'Perplexity AI', logo: '/src/assets/logos/perplexity.svg', category: 'AI 与效率工具', description: '把搜索变成一场有引据的对话。极净的单栏排版和精准的源引标注，让每个问题都拥有透明的思考脉络。', website: 'https://www.perplexity.ai' },
  { id: 5, name: 'Discord', logo: '/src/assets/logos/discord.svg', category: '社交与内容', description: '从游戏语音起家，却长成了最有归属感的社区容器。紧凑而不拥挤的聊天设计，为每个小圈子打造了数字客厅。', website: 'https://discord.com' },
  { id: 6, name: 'Notion', logo: '/src/assets/logos/notion.svg', category: 'AI 与效率工具', description: '将文档、数据库与知识库融为一体，成为思考的乐高积木。灵活的块结构让每个人都能搭建属于自己的数字工作台。', website: 'https://www.notion.so' },
  { id: 7, name: 'Duolingo', logo: '/src/assets/logos/duolinguo.svg', category: '其他', description: '让坚持学习变成一种微笑的惯性。圆润的角色、微激励和游戏化进度回环，将语言习得拆解为可触碰的每日小成就。', website: 'https://www.duolingo.com' },
];

const EXTENDED_DATA = [...DATA.slice(-3), ...DATA, ...DATA.slice(0, 3)];
const REAL_LENGTH = DATA.length;
const REAL_START = 3;
const LOOP_END = REAL_START + REAL_LENGTH - 1;

function FlipCard({ card, isFlipped, instantFlip, cardWidth, cardHeight, isMobile }: { card: CardData; isFlipped: boolean; instantFlip: boolean; cardWidth: number; cardHeight: number; isMobile: boolean }) {
  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: cardWidth, height: cardHeight, perspective: 1200, transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={instantFlip ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
      >
        <div
          className={`absolute inset-0 bg-[#181818] rounded-2xl flex flex-col items-center justify-center ${isMobile ? 'p-5' : 'p-6'} gap-2 ${isMobile ? '' : 'sm:gap-3'}`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <img src={card.logo} alt={card.name} className="w-14 h-14 object-contain" />
          <h3 className={`text-white font-semibold ${isMobile ? 'text-sm' : 'text-base'}`}>{card.name}</h3>
          <span className={`text-xs px-3 py-1 rounded-full bg-white/10 ${isMobile ? 'text-white/70' : 'text-white/70'}`}>{card.category}</span>
        </div>
        <div
          className={`absolute inset-0 rounded-2xl flex flex-col items-start justify-center ${isMobile ? 'p-5' : 'p-6'} gap-2 ${isMobile ? '' : 'sm:gap-3'}`}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(145deg, #5B3D99 0%, #7C5CC4 40%, #9D7AE5 100%)'
          }}
        >
          <img src={card.logo} alt={card.name} className="w-14 h-14 object-contain" />
          <h3 className={`text-white font-semibold ${isMobile ? 'text-sm' : 'text-base'}`}>{card.name}</h3>
          <span className={`text-xs px-3 py-1 rounded-full bg-white/20 ${isMobile ? 'text-white/80' : 'text-white/80'}`}>{card.category}</span>
          <p className={`text-white/90 leading-relaxed ${isMobile ? 'text-xs line-clamp-3 text-left mt-1' : 'text-sm'}`}>{card.description}</p>
          <div className={`mt-auto ${isMobile ? 'pt-2' : 'pt-4'}`} />
          <a
            href={card.website}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-medium rounded-full transition-all duration-300 ${isMobile ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-sm'}`}
          >
            官网
            <ExternalLink size={12} />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function Carousel() {
  const [trackIndex, setTrackIndex] = useState(REAL_START);
  const [translateX, setTranslateX] = useState(0);
  const [forceInstantFlip, setForceInstantFlip] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isResettingRef = useRef(false);
  const isTransitioningRef = useRef(false);

  const cardWidth = isMobile ? MOBILE_CARD_WIDTH : DESKTOP_CARD_WIDTH;
  const cardHeight = isMobile ? MOBILE_CARD_HEIGHT : DESKTOP_CARD_HEIGHT;
  const cardGap = isMobile ? 8 : DESKTOP_CARD_GAP;
  const cardStep = cardWidth + cardGap;

  const getTranslateX = (index: number) => {
    if (containerWidth === 0) return -index * cardStep;
    return containerWidth / 2 - index * cardStep - cardWidth / 2;
  };

  useEffect(() => {
    const updateDimensions = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      if (containerRef.current) {
        const newWidth = containerRef.current.offsetWidth;
        
        if (trackRef.current && !isTransitioningRef.current) {
          trackRef.current.style.transition = 'none';
          setContainerWidth(newWidth);
          requestAnimationFrame(() => {
            if (trackRef.current) {
              trackRef.current.offsetHeight;
              trackRef.current.style.transition = 'transform 0.5s ease-out';
            }
          });
        } else {
          setContainerWidth(newWidth);
        }
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    setTranslateX(getTranslateX(trackIndex));
  }, [trackIndex, containerWidth]);

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (isResettingRef.current) return;
      isTransitioningRef.current = true;
      setTrackIndex(prev => prev + 1);
      
      setTimeout(() => {
        isTransitioningRef.current = false;
      }, ANIMATION_DURATION);
    }, AUTO_PLAY_INTERVAL);
  };

  const stopInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetToStart = () => {
    if (isResettingRef.current) return;
    isResettingRef.current = true;
    stopInterval();

    setForceInstantFlip(true);

    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
    }

    setTrackIndex(REAL_START);
    setTranslateX(getTranslateX(REAL_START));

    requestAnimationFrame(() => {
      if (trackRef.current) {
        trackRef.current.offsetHeight;
      }
      requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.style.transition = 'transform 0.5s ease-out';
        }
        setForceInstantFlip(false);
        isResettingRef.current = false;
        startInterval();
      });
    });
  };

  useEffect(() => {
    if (trackIndex > LOOP_END && !isResettingRef.current) {
      const timeout = setTimeout(() => {
        resetToStart();
      }, ANIMATION_DURATION);
      return () => clearTimeout(timeout);
    }
  }, [trackIndex]);

  useEffect(() => {
    startInterval();
    return () => {
      stopInterval();
    };
  }, [isMobile]);

  const handleDotClick = (realIndex: number) => {
    if (isResettingRef.current) return;
    stopInterval();

    const targetIndex = REAL_START + realIndex;

    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
      trackRef.current.style.transform = `translateX(${getTranslateX(targetIndex)}px)`;
    }

    requestAnimationFrame(() => {
      if (trackRef.current) {
        trackRef.current.offsetHeight;
      }
      requestAnimationFrame(() => {
        isTransitioningRef.current = true;
        setTrackIndex(targetIndex);
        if (trackRef.current) {
          trackRef.current.style.transition = 'transform 0.5s ease-out';
        }
        
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, ANIMATION_DURATION);
        
        startInterval();
      });
    });
  };

  const activeRealIndex = (trackIndex - REAL_START + REAL_LENGTH) % REAL_LENGTH;

  return (
    <div className="w-full">
      <div className="mb-4 sm:mb-6">
        <h2 className="text-sm font-medium text-white/70">瞩目产品</h2>
      </div>
      <div
        ref={containerRef}
        className="w-full max-w-5xl mx-auto overflow-hidden"
        style={{ height: cardHeight }}
      >
        <div
          ref={trackRef}
          className="flex gap-2 sm:gap-4"
          style={{
            transform: `translateX(${translateX}px)`,
            transition: isTransitioningRef.current ? 'transform 0.5s ease-out' : 'none',
          }}
        >
          {EXTENDED_DATA.map((card, index) => (
            <FlipCard
              key={`${card.name}-${index}`}
              card={card}
              isFlipped={index === trackIndex}
              instantFlip={forceInstantFlip && index === trackIndex}
              cardWidth={cardWidth}
              cardHeight={cardHeight}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2 mt-4 sm:mt-6 justify-center">
        {DATA.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeRealIndex ? 'bg-[#8B61F6] w-6' : 'bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}