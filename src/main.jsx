import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, Film, MapPin, Navigation, Play, RadioTower, Route, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';
import { getFlightPlaybackDirection } from './flightPlayback.mjs';
import { getPlaybackFrameIndex } from './playbackTimeline.mjs';
import './styles.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);

const imageCredits = [
  '重庆夜景：Jonipoon / Wikimedia Commons / CC BY 3.0',
  '洪崖洞天际线：Maple Doctor / Wikimedia Commons / CC BY-SA 4.0',
  '洪崖洞：xiquinhosilva / Wikimedia Commons / CC BY 2.0',
  '长江索道：rheins / Wikimedia Commons / CC BY 3.0'
];

const heroImage =
  '/images/chongqing/chongqing-night-yuzhong.jpg';

const skylineImage =
  '/images/chongqing/chongqing-skyline-at-night.png';

const cablewayImage =
  '/images/chongqing/chongqing-yangtze-river-cableway.jpg';

const hongyaImage =
  '/images/chongqing/hongya-cave-20180520.jpg';

const destinations = [
  {
    eyebrow: 'Chapter 01',
    frame: 'FRAME 012',
    timecode: '00:12',
    title: '洪崖洞',
    label: '江岸灯楼',
    shot: '依崖观灯 / 江风入夜',
    copy: '吊脚楼顺着崖壁层层亮起，嘉陵江把灯影揉成碎金。站在桥上回望，山城的夜像一封慢慢展开的邀请。',
    image: hongyaImage,
    accent: '#ff3864',
    stat: '11F',
    coord: '29.5649 N / 106.5739 E',
    route: '嘉陵江岸 / 千厮门桥视角',
    meta: '吊脚楼 / 江岸 / 夜游',
    tags: ['吊脚楼灯火', '江岸夜游', '桥上回望']
  },
  {
    eyebrow: 'Chapter 02',
    frame: 'FRAME 026',
    timecode: '00:26',
    title: '解放碑',
    label: '城市原点',
    shot: '街巷漫步 / 人间烟火',
    copy: '从碑下出发，步行街的招牌、火锅香气和人潮声浪一层层涌来。这里是重庆的中心，也是旅人抵达山城的第一声问候。',
    image: skylineImage,
    accent: '#14f1ff',
    stat: '00:00',
    coord: '29.5627 N / 106.5770 E',
    route: '民权路 / 八一路步行街',
    meta: '城市中心 / 步行街 / 光影',
    tags: ['城市坐标', '步行街烟火', '老城入口']
  },
  {
    eyebrow: 'Chapter 03',
    frame: 'FRAME 041',
    timecode: '00:41',
    title: '长江索道',
    label: '越江视角',
    shot: '空中越江 / 山水换岸',
    copy: '索道车厢越过长江，脚下是江水，身旁是楼群。几分钟的航程，把重庆的高差、江岸和雾气都装进一扇窗里。',
    image: cablewayImage,
    accent: '#ffb000',
    stat: '1166m',
    coord: '29.5599 N / 106.5900 E',
    route: '新华路站 / 上新街站',
    meta: '过江 / 空中 / 复古',
    tags: ['空中看江', '两岸换景', '老重庆记忆']
  },
  {
    eyebrow: 'Chapter 04',
    frame: 'FRAME 057',
    timecode: '00:57',
    title: '李子坝',
    label: '立体山城',
    shot: '轻轨穿楼 / 山城折叠',
    copy: '列车从楼宇中穿行而过，轨道、坡道、江岸和居民日常在同一处交会。重庆的立体感，不在地图上，在抬头的一瞬间。',
    image: skylineImage,
    accent: '#a855f7',
    stat: '8D',
    coord: '29.5522 N / 106.5344 E',
    route: '轨道 2 号线 / 李子坝站',
    meta: '轻轨 / 穿楼 / 山城',
    tags: ['轨道穿楼', '立体交通', '山城地形']
  },
  {
    eyebrow: 'Chapter 05',
    frame: 'FRAME 073',
    timecode: '01:13',
    title: '南山夜景',
    label: '登高望城',
    shot: '登高远眺 / 两江灯火',
    copy: '夜色抵达南山，城市在脚下铺成一片灯海。两江交汇、桥梁纵横，万家灯火把这一晚轻轻收束。',
    image: heroImage,
    accent: '#2dff8f',
    stat: '360',
    coord: '29.5419 N / 106.5967 E',
    route: '南山一棵树 / 观景台',
    meta: '观景台 / 两江 / 终章',
    tags: ['两江夜色', '登高望城', '灯火终章']
  }
];

const playbackFrames = [
  {
    code: '00:00',
    scene: '起飞点',
    caption: '旅程起笔 / 江风起航'
  },
  ...destinations.map((item) => ({
    code: item.timecode,
    scene: item.title,
    caption: `${item.label} / ${item.shot}`
  })),
  {
    code: '01:28',
    scene: '山城终章',
    caption: '终章回望 / 两江灯火'
  }
];

const backgroundFrames = [
  { title: '起飞点', image: skylineImage, type: 'launch' },
  ...destinations.map((item) => ({ title: item.title, image: item.image, type: 'scene' })),
  { title: '山城终章', image: heroImage, type: 'terminal' }
];

const flightPath =
  'M 170 335 C 435 190 590 490 875 330 S 1335 145 1645 330 S 2035 520 2355 318 S 2760 130 3145 306 S 3500 455 3910 300';

function PaperPlane() {
  return (
    <div className="paper-plane" aria-hidden="true">
      <svg viewBox="0 0 96 72" role="img">
        <defs>
          <linearGradient id="planeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="44%" stopColor="#6dfcff" />
            <stop offset="100%" stopColor="#ff477e" />
          </linearGradient>
          <filter id="planeShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#17f6ff" floodOpacity="0.8" />
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#ff2e73" floodOpacity="0.32" />
          </filter>
        </defs>
        <path
          d="M90 7 8 36l31 9 11 20 8-17 21 12L90 7Z"
          fill="url(#planeGlow)"
          filter="url(#planeShadow)"
        />
        <path d="M39 45 90 7 50 48" fill="none" stroke="#08111f" strokeWidth="3" opacity="0.56" />
        <path d="M8 36 50 48" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
      </svg>
    </div>
  );
}

function SceneCard({ item, index, total }) {
  return (
    <article className="scene-card" style={{ '--accent': item.accent }}>
      <div className="scene-card__image" style={{ backgroundImage: `url(${item.image})` }} />
      <div className="scene-card__neon" aria-hidden="true" />
      <div className="scene-card__scan" aria-hidden="true" />
      <div className="scene-card__node" aria-hidden="true" />
      <div className="scene-card__frame">
        <span>{item.frame}</span>
        <strong>{item.timecode}</strong>
      </div>
      <div className="scene-card__content">
        <span className="scene-card__eyebrow">{item.eyebrow}</span>
        <div className="scene-card__scene">
          <span>{item.shot}</span>
          <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        </div>
        <h3>{item.title}</h3>
        <div className="scene-card__route">
          <MapPin size={16} />
          <span>{item.route}</span>
        </div>
        <p>{item.copy}</p>
        <div className="scene-card__tags" aria-label={`${item.title}旅行标签`}>
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className="scene-card__hud">
        <span>{item.label}</span>
        <span>{item.coord}</span>
        <span>{item.meta}</span>
      </div>
      <strong className="scene-card__stat">{item.stat}</strong>
    </article>
  );
}

function LaunchScene() {
  return (
    <article className="launch-scene" style={{ '--accent': '#14f1ff' }}>
      <div className="launch-scene__image" style={{ backgroundImage: `url(${skylineImage})` }} />
      <div className="launch-scene__halo" aria-hidden="true" />
      <div className="launch-scene__frame">
        <span>FRAME 000</span>
        <strong>00:00</strong>
      </div>
      <div className="launch-scene__content">
        <span className="scene-card__eyebrow">江风起航</span>
        <h3>起飞点</h3>
        <p>从江面的一阵晚风开始，把视线交给滚动条。灯火、桥影和山脊会依次展开，带你读一遍重庆的夜。</p>
      </div>
      <div className="launch-scene__marker">
        <RadioTower size={30} />
        <span>CQ-FLIGHT-00</span>
      </div>
    </article>
  );
}

const BackgroundTrack = React.forwardRef(function BackgroundTrack({ frames }, ref) {
  return (
    <div className="journey__background" aria-hidden="true">
      <div className="journey__background-track" ref={ref}>
        {frames.map((frame) => (
          <div className={`journey-bg-frame journey-bg-frame--${frame.type}`} key={frame.title}>
            <div
              className="journey-bg-frame__image"
              style={{ backgroundImage: `url(${frame.image})` }}
            />
          </div>
        ))}
      </div>
      <div className="journey__background-vignette" />
    </div>
  );
});

function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const transitionRef = useRef(null);
  const journeyRef = useRef(null);
  const trackRef = useRef(null);
  const backgroundTrackRef = useRef(null);
  const planeRef = useRef(null);
  const planeBodyRef = useRef(null);
  const planeDirectionRef = useRef(null);
  const trailRef = useRef(null);
  const trailGradientRef = useRef(null);
  const progressRef = useRef(null);
  const timecodeRef = useRef(null);
  const currentFrameRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add('is-loaded');
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 761px)',
        reduceMotion: '(prefers-reduced-motion: reduce)'
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions;

        if (reduceMotion) {
          gsap.set('.reveal, .scene-card, .journey-marker', { autoAlpha: 1, y: 0, x: 0, scale: 1 });
          gsap.set(trailRef.current, { strokeDashoffset: 0, autoAlpha: 0.4 });
          return;
        }

      gsap.from('.hero__kicker, .hero h1, .hero__copy, .hero__actions, .hero__fact', {
        autoAlpha: 0,
        y: 36,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.11
      });

      const heroTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });

      heroTl
        .to('.hero__content', { yPercent: -18, autoAlpha: 0.22, duration: 1 }, 0)
        .to('.hero__facts', { yPercent: 22, autoAlpha: 0.16, duration: 1 }, 0)
        .to('.hero__fact', { y: -22, stagger: 0.05, duration: 0.8 }, 0.08);

      gsap.to('.hero__backdrop', {
        scale: 1.22,
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.hero__hud', {
        yPercent: -20,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.scroll-cue', {
        y: -28,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '45% top',
          scrub: true
        }
      });

      gsap.to('.hero__grain', {
        opacity: 0.58,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.fromTo(
        '.transition__image',
        { scale: 1.18, filter: 'brightness(0.62) saturate(1.25) blur(3px)' },
        {
          scale: 1,
          filter: 'brightness(0.92) saturate(1.35) blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: transitionRef.current,
            start: 'top bottom',
            end: 'bottom center',
            scrub: true
          }
        }
      );

      gsap.to('.transition__mask', {
        opacity: 0.62,
        backgroundPosition: '0 120px, 50% 45%',
        ease: 'none',
        scrollTrigger: {
          trigger: transitionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      const transitionTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: transitionRef.current,
          start: 'top 80%',
          end: 'bottom top',
          scrub: 1
        }
      });

      transitionTl
        .fromTo(
          '.transition__content .reveal',
          { autoAlpha: 0, y: 70 },
          { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.34, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.transition__note',
          { autoAlpha: 0, y: 34, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.28, ease: 'power2.out' },
          0.16
        )
        .to('.transition__content', { y: -76, autoAlpha: 0.36, duration: 0.44 }, 0.58)
        .to('.transition__notes', { y: -36, autoAlpha: 0.24, duration: 0.34 }, 0.66);

      const cards = gsap.utils.toArray('.scene-card');
      const markers = gsap.utils.toArray('.journey-marker');
      const parallaxLayers = gsap.utils.toArray('.scene-card__image, .launch-scene__image');
      const takeoffScene = document.querySelector('.launch-scene');
      const getScrollAmount = () => {
        const track = trackRef.current;
        return -(track.scrollWidth - window.innerWidth);
      };
      const getScrollDistance = () => {
        const track = trackRef.current;
        return Math.max(track.scrollWidth - window.innerWidth, window.innerHeight) * 1.18;
      };
      const pathLength = trailRef.current?.getTotalLength?.() || 1500;
      let currentDirectionClass = '';
      let currentPlaybackFrameIndex = -1;

      const applyFlightDirection = (direction) => {
        const flightDirection = getFlightPlaybackDirection(direction);

        if (flightDirection.directionClass === currentDirectionClass) {
          return;
        }

        currentDirectionClass = flightDirection.directionClass;
        journeyRef.current.classList.toggle('is-reversing', flightDirection.isReverse);
        journeyRef.current.classList.toggle('is-forward', !flightDirection.isReverse);

        if (trailGradientRef.current) {
          trailGradientRef.current.setAttribute('x1', flightDirection.gradientStart);
          trailGradientRef.current.setAttribute('x2', flightDirection.gradientEnd);
        }

        gsap.to(planeDirectionRef.current, {
          rotation: flightDirection.planeRotation,
          duration: 0.18,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      };

      const applyPlaybackFrame = (frameIndex) => {
        if (frameIndex === currentPlaybackFrameIndex) {
          return;
        }

        currentPlaybackFrameIndex = frameIndex;
        const frame = playbackFrames[frameIndex];

        if (timecodeRef.current && timecodeRef.current.textContent !== frame.code) {
          timecodeRef.current.textContent = frame.code;
        }

        if (currentFrameRef.current && currentFrameRef.current.textContent !== frame.scene) {
          currentFrameRef.current.textContent = frame.scene;
        }

        if (captionRef.current && captionRef.current.textContent !== frame.caption) {
          captionRef.current.textContent = frame.caption;
        }

        markers.forEach((marker, index) => {
          marker.classList.toggle('is-active', index <= frameIndex);
        });

      };

      gsap.set(trailRef.current, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        autoAlpha: 0.88
      });
      gsap.set(planeRef.current, { x: 0, y: 0, scale: isDesktop ? 1.08 : 0.82 });
      gsap.set(planeBodyRef.current, { transformOrigin: '50% 50%' });
      gsap.set(planeDirectionRef.current, { transformOrigin: '50% 50%' });
      applyFlightDirection(1);
      applyPlaybackFrame(0);

      const journeyTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: journeyRef.current,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyFlightDirection(self.direction);

            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }

            applyPlaybackFrame(getPlaybackFrameIndex(self.progress, playbackFrames.length));
          }
        }
      });

      journeyTl
        .addLabel('takeoff', 0)
        .from('.journey__intro', { autoAlpha: 0, y: 28, duration: 0.16, ease: 'power2.out' }, 'takeoff')
        .from('.journey__topline span', { autoAlpha: 0, y: -16, duration: 0.24, stagger: 0.05, ease: 'power2.out' }, 0.03)
        .to(trackRef.current, { x: getScrollAmount, duration: 4.9, ease: 'none' }, 0.15)
        .to(backgroundTrackRef.current, { x: getScrollAmount, duration: 4.9, ease: 'none' }, 0.15)
        .to('.journey__intro', { autoAlpha: 0, y: -44, duration: 0.18, ease: 'power2.inOut' }, 0.2)
        .set('.journey__intro', { autoAlpha: 0 }, 0.38)
        .to(
          planeRef.current,
          {
            motionPath: {
              path: '#flight-path',
              align: '#flight-path',
              alignOrigin: [0.5, 0.5],
              autoRotate: 18
            },
            keyframes: {
              scale: [0.82, 1.02, 0.9, 1.06, 0.95, 1.01],
              filter: [
                'drop-shadow(0 0 8px rgba(20, 241, 255, 0.68))',
                'drop-shadow(0 0 22px rgba(255, 56, 100, 0.86))',
                'drop-shadow(0 0 18px rgba(45, 255, 143, 0.72))',
                'drop-shadow(0 0 26px rgba(255, 176, 0, 0.78))',
                'drop-shadow(0 0 18px rgba(20, 241, 255, 0.78))'
              ]
            },
            duration: 4.6
          },
          0.25
        )
        .to(trailRef.current, { strokeDashoffset: 0, duration: 4.5 }, 0.29)
        .to('.flight-flare', {
          motionPath: {
            path: '#flight-path',
            align: '#flight-path',
            alignOrigin: [0.5, 0.5]
          },
          duration: 4.6
        }, 0.25)
        .to(planeBodyRef.current, {
          keyframes: {
            y: [0, -13, 10, -19, 8, -8, 0],
            rotation: [0, -7, 10, -12, 8, -5, 0],
            rotationY: [0, -18, 14, -22, 16, -8, 0]
          },
          duration: 4.6,
          ease: 'sine.inOut'
        }, 0.25)
        .to('.journey__light', { xPercent: 42, opacity: 0.82, duration: 4.7, ease: 'none' }, 0.2)
        .to('.journey__grid', { backgroundPosition: '180px 0, 0 140px', duration: 4.9, ease: 'none' }, 0.1);

      gsap.to('.scene-ribbon__beam', {
        xPercent: 80,
        autoAlpha: 0.94,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      if (takeoffScene) {
        gsap.fromTo(
          takeoffScene.querySelectorAll('.launch-scene__content, .launch-scene__marker'),
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: takeoffScene,
              containerAnimation: journeyTl,
              start: 'left 66%',
              end: 'center center',
              scrub: true
            }
          }
        );
      }

      cards.forEach((card) => {
        const content = card.querySelector('.scene-card__content');
        const hud = card.querySelector('.scene-card__hud');
        const node = card.querySelector('.scene-card__node');
        const detailItems = card.querySelectorAll('.scene-card__scene, .scene-card__route, .scene-card__tags span');
        const stat = card.querySelector('.scene-card__stat');

        gsap.fromTo(card, { scale: 0.94 }, {
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            containerAnimation: journeyTl,
            start: 'left 76%',
            end: 'center center',
            scrub: true
          }
        });

        gsap.fromTo([content, hud, node], { autoAlpha: 0, y: 34 }, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            containerAnimation: journeyTl,
            start: 'left 68%',
            end: 'center 48%',
            scrub: true
          }
        });

        gsap.fromTo(detailItems, { autoAlpha: 0, y: 18 }, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            containerAnimation: journeyTl,
            start: 'left 64%',
            end: 'center 45%',
            scrub: true
          }
        });

        gsap.fromTo(stat, { autoAlpha: 0.18, scale: 0.86, x: 30 }, {
          autoAlpha: 0.82,
          scale: 1,
          x: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            containerAnimation: journeyTl,
            start: 'left 72%',
            end: 'center center',
            scrub: true
          }
        });

        gsap.to(card, {
          '--wash': 1,
          scrollTrigger: {
            trigger: card,
            containerAnimation: journeyTl,
            start: 'left 58%',
            end: 'right 42%',
            scrub: true
          }
        });
      });

      parallaxLayers.forEach((layer) => {
        gsap.fromTo(
          layer,
          { xPercent: -4, scale: 1.12 },
          {
            xPercent: 4,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: layer.parentElement,
              containerAnimation: journeyTl,
              start: 'left right',
              end: 'right left',
              scrub: true
            }
          }
        );
      });

      const finaleTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '.finale',
          start: 'top 82%',
          end: 'bottom bottom',
          scrub: 1
        }
      });

      finaleTl
        .fromTo(
          '.finale__panel > *',
          { autoAlpha: 0, y: 48 },
          { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.36, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.finale__itinerary-card',
          { autoAlpha: 0, y: 40, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.32, ease: 'power2.out' },
          0.2
        )
        .to('.finale__panel', { y: -38, duration: 0.34 }, 0.66);

      gsap.to('.finale__backdrop', {
        scale: 1.16,
        filter: 'brightness(0.76) saturate(1.42)',
        ease: 'none',
        scrollTrigger: {
          trigger: '.finale',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.site-footer', {
        backgroundColor: '#080a16',
        color: 'rgba(231, 248, 255, 0.78)',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true
        }
      });
      }
    );

    return () => mm.revert();
  }, { scope: rootRef });

  return (
    <main ref={rootRef}>
      <section className="hero" id="top" ref={heroRef} aria-label="山城入夜开场">
        <div className="hero__backdrop" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="hero__grain" aria-hidden="true" />
        <div className="hero__hud" aria-hidden="true">
          <span>嘉陵江晚风</span>
          <span>两江灯火路线</span>
          <span>山城入夜专题</span>
        </div>
        <div className="hero__content">
          <p className="hero__kicker">重庆山水夜游指南</p>
          <h1>山城入夜</h1>
          <p className="hero__copy">
            沿两江灯火出发，穿过吊脚楼、索道与坡巷，在重庆的夜色里看见山水城相拥。
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#journey">
              <Navigation size={18} />
              开启山城夜游
            </a>
            <a className="button button--ghost" href="#first-light">
              <ArrowDown size={18} />
              顺江风继续
            </a>
          </div>
          <div className="hero__facts" aria-label="重庆夜游亮点">
            <span className="hero__fact">
              <b>两江交汇</b>
              <em>山水城相拥</em>
            </span>
            <span className="hero__fact">
              <b>夜游路线</b>
              <em>洪崖洞至南山</em>
            </span>
            <span className="hero__fact">
              <b>慢行建议</b>
              <em>傍晚入城，夜色登高</em>
            </span>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </section>

      <section className="transition-scene" ref={transitionRef} id="first-light" aria-label="进入山城">
        <div className="transition__image" style={{ backgroundImage: `url(${skylineImage})` }} />
        <div className="transition__mask" aria-hidden="true" />
        <div className="transition__content">
          <span className="reveal chapter-tag">山水入城 / 雾起两江</span>
          <h2 className="reveal">雾从江面升起，灯火沿山坡一盏盏醒来。</h2>
          <p className="reveal">
            重庆不是平铺开的城市。它把江水、桥梁、坡道和街巷折叠在一起，白天适合慢走，夜晚适合抬头。
          </p>
          <div className="transition__notes" aria-label="山城旅行关键词">
            <span className="transition__note">嘉陵江风</span>
            <span className="transition__note">石梯街巷</span>
            <span className="transition__note">桥影灯河</span>
          </div>
        </div>
      </section>

      <section className="journey" id="journey" ref={journeyRef} aria-label="重庆景点横向飞行">
        <BackgroundTrack frames={backgroundFrames} ref={backgroundTrackRef} />
        <div className="journey__grid" aria-hidden="true" />
        <div className="journey__light" aria-hidden="true" />
        <div className="journey__topline">
          <span>
            <Route size={14} />
            山城慢游路线 / 五站夜游
          </span>
          <span>
            <Film size={14} />
            滚动播放 / 时间轴导览
          </span>
        </div>
        <div className="journey__intro">
          <span className="chapter-tag">路线展开 / 从江岸到山顶</span>
          <h2>顺着滚动条，让一条夜游路线在山水之间展开。</h2>
        </div>
        <div className="journey__track" ref={trackRef}>
          <div className="scene-ribbon">
            <div className="scene-ribbon__beam" aria-hidden="true" />
            <svg className="flight-map" viewBox="0 0 4300 700" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="trailGradient" ref={trailGradientRef} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff3864" stopOpacity="0" />
                  <stop offset="12%" stopColor="#ff3864" stopOpacity="0.82" />
                  <stop offset="52%" stopColor="#14f1ff" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#ffb000" stopOpacity="0.9" />
                </linearGradient>
                <filter id="trailGlow" x="-20%" y="-160%" width="140%" height="420%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path id="flight-path" className="flight-path__line" ref={trailRef} d={flightPath} />
            </svg>
            <div className="flight-flare" aria-hidden="true" />
            <div className="plane-wrap" ref={planeRef}>
              <div className="plane-body" ref={planeBodyRef}>
                <div className="plane-direction" ref={planeDirectionRef}>
                  <PaperPlane />
                </div>
              </div>
            </div>
            <LaunchScene />
            {destinations.map((item, index) => (
              <SceneCard item={item} index={index} key={item.title} total={destinations.length} />
            ))}
          </div>
          <div className="scene-terminal">
            <Sparkles size={32} />
            <h3>行程落款</h3>
            <p>从江岸灯火到山顶夜景，纸飞机替你把这条路线写成一晚可抵达的重庆。</p>
          </div>
        </div>
        <div className="journey__player" aria-hidden="true">
          <div className="journey__player-main">
            <span className="journey__player-chip">
              <Play size={14} />
              Scroll Play
            </span>
            <strong ref={timecodeRef}>{playbackFrames[0].code}</strong>
            <span ref={currentFrameRef}>{playbackFrames[0].scene}</span>
            <em ref={captionRef}>{playbackFrames[0].caption}</em>
          </div>
          <div className="journey__timeline">
            <div className="journey__timeline-rail">
              <span ref={progressRef} />
            </div>
            <div className="journey__markers">
              {playbackFrames.map((frame, index) => (
                <span
                  className={`journey-marker${index === 0 ? ' is-active' : ''}`}
                  key={`${frame.code}-${frame.scene}`}
                  style={{ '--marker': `${(index / (playbackFrames.length - 1)) * 100}%` }}
                >
                  <i />
                  <b>{frame.scene}</b>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="finale" aria-label="重庆旅行终章">
        <div className="finale__backdrop" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="finale__panel">
          <span className="chapter-tag">带着路线出发 / 山城第一夜</span>
          <h2>把这一夜的山水灯火，安排进你的重庆第一天。</h2>
          <p>
            傍晚抵达江岸，入夜穿过街巷和索道，最后登上南山。重庆会用灯火、坡道和一锅热气腾腾的夜色迎接你。
          </p>
          <div className="finale__itinerary" aria-label="重庆第一夜建议行程">
            <article className="finale__itinerary-card">
              <span>18:30</span>
              <strong>江岸入夜</strong>
              <p>从洪崖洞和千厮门桥开始，看吊脚楼灯影落进江面。</p>
            </article>
            <article className="finale__itinerary-card">
              <span>20:00</span>
              <strong>索道越江</strong>
              <p>坐上长江索道，把两岸楼群和江风收进同一扇窗。</p>
            </article>
            <article className="finale__itinerary-card">
              <span>21:30</span>
              <strong>南山望城</strong>
              <p>登高回望两江灯火，为山城第一夜留一个完整句号。</p>
            </article>
          </div>
          <a className="button button--primary" href="#top" onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>
            <Navigation size={18} />
            重走这条夜游线
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <span>重庆山水夜游文旅概念页</span>
        <span>{imageCredits.join(' · ')}</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
