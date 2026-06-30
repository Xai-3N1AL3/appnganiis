import { useEffect, useRef } from 'react';

class GlowParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
  hue: number;
  canvasWidth: number;
  canvasHeight: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.radius = Math.random() * 50 + 20;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.3 + 0.1;
    this.hue = Math.random() * 20 + 330;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < -this.radius) this.x = this.canvasWidth + this.radius;
    if (this.x > this.canvasWidth + this.radius) this.x = -this.radius;
    if (this.y < -this.radius) this.y = this.canvasHeight + this.radius;
    if (this.y > this.canvasHeight + this.radius) this.y = -this.radius;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
    gradient.addColorStop(0, `hsla(${this.hue}, 100%, 80%, ${this.opacity})`);
    gradient.addColorStop(1, `hsla(${this.hue}, 100%, 50%, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Heart {
  canvasWidth: number;
  canvasHeight: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  fadeRate: number;
  sway: number;
  swaySpeed: number;
  swayOffset: number;
  color: string;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.x = Math.random() * canvasWidth;
    this.y = canvasHeight + Math.random() * 100;
    this.size = Math.random() * 15 + 8;
    this.speed = Math.random() * 1 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.3;
    this.fadeRate = Math.random() * 0.002 + 0.001;
    this.sway = Math.random() * 2;
    this.swaySpeed = Math.random() * 0.02 + 0.01;
    this.swayOffset = Math.random() * Math.PI * 2;
    this.color = this.pickColor();
  }

  pickColor(): string {
    const colors = ['#FFB6C1', '#FF69B4', '#FFC0CB', '#FF1493'];
    return colors[Math.floor(Math.random() * 4)];
  }

  update() {
    this.y -= this.speed;
    this.swayOffset += this.swaySpeed;
    this.x += Math.sin(this.swayOffset) * 0.5;
    this.opacity -= this.fadeRate;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.opacity <= 0) return;
    ctx.globalAlpha = this.opacity;
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.size / 20, this.size / 20);
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(-15, -25, -25, -10, 0, 15);
    ctx.bezierCurveTo(25, -10, 15, -25, 0, -10);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  isDead(): boolean {
    return this.opacity <= 0 || this.y < -50;
  }
}

class Sparkle {
  canvasWidth: number;
  canvasHeight: number;
  x: number;
  y: number;
  size: number;
  maxOpacity: number;
  opacity: number;
  fadeIn: boolean;
  fadeSpeed: number;
  color: string;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.size = Math.random() * 3 + 1;
    this.maxOpacity = Math.random() * 0.8 + 0.2;
    this.opacity = 0;
    this.fadeIn = true;
    this.fadeSpeed = Math.random() * 0.02 + 0.01;
    this.color = Math.random() > 0.5 ? '#FFE4B5' : '#FFFFFF';
  }

  update() {
    if (this.fadeIn) {
      this.opacity += this.fadeSpeed;
      if (this.opacity >= this.maxOpacity) this.fadeIn = false;
    } else {
      this.opacity -= this.fadeSpeed * 0.5;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.opacity <= 0) return;
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-this.size / 4, -this.size, this.size / 2, this.size * 2);
    ctx.fillRect(-this.size, -this.size / 4, this.size * 2, this.size / 2);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  isDead(): boolean {
    return this.opacity <= 0 && !this.fadeIn;
  }
}

export default function FloatingHearts() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let isMobile = w < 768;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      isMobile = w < 768;
    };

    window.addEventListener('resize', resize);
    resize();

    const hearts: Heart[] = [];
    const sparkles: Sparkle[] = [];
    const glows: GlowParticle[] = Array.from({ length: 15 }, () => new GlowParticle(w, h));

    let animationId: number;

    const animate = () => {
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, w, h);

      for (const glow of glows) {
        glow.update();
        glow.draw(ctx);
      }

      const heartSpawnRate = isMobile ? 0.015 : 0.03;
      if (Math.random() < heartSpawnRate) {
        hearts.push(new Heart(w, h));
      }

      for (let i = hearts.length - 1; i >= 0; i--) {
        hearts[i].update();
        hearts[i].draw(ctx);
        if (hearts[i].isDead()) {
          hearts.splice(i, 1);
        }
      }

      const sparkleSpawnRate = isMobile ? 0.025 : 0.05;
      if (Math.random() < sparkleSpawnRate) {
        sparkles.push(new Sparkle(w, h));
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        sparkles[i].update();
        sparkles[i].draw(ctx);
        if (sparkles[i].isDead()) {
          sparkles.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
