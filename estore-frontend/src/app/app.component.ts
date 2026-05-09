import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <div class="site-bg">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
      <div class="bg-shape shape-4"></div>
      <div class="bg-shape shape-5"></div>
      <div class="bg-shape shape-6"></div>

      <div class="bg-ring ring-1"></div>
      <div class="bg-ring ring-2"></div>
      <div class="bg-ring ring-3"></div>

      <div class="bg-glow glow-1"></div>
      <div class="bg-glow glow-2"></div>
      <div class="bg-glow glow-3"></div>
    </div>

    <div class="site-content">
      <app-navbar></app-navbar>
      <router-outlet></router-outlet>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
      min-height: 100vh;
      overflow-x: hidden;
    }

    .site-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
      background:
        radial-gradient(circle at 15% 20%, rgba(255,255,255,0.72), transparent 22%),
        radial-gradient(circle at 85% 18%, rgba(222,184,135,0.22), transparent 24%),
        radial-gradient(circle at 75% 78%, rgba(200,159,106,0.20), transparent 26%),
        radial-gradient(circle at 20% 85%, rgba(255,255,255,0.45), transparent 18%);
    }

    .site-content {
      position: relative;
      z-index: 1;
    }

    .bg-shape,
    .bg-ring,
    .bg-glow {
      position: absolute;
      border-radius: 50%;
      will-change: transform;
    }

    .bg-shape {
      background: linear-gradient(135deg, rgba(255,255,255,0.85), rgba(222,184,135,0.28));
      border: 1px solid rgba(255,255,255,0.5);
      box-shadow: 0 20px 60px rgba(0,0,0,0.05);
      backdrop-filter: blur(10px);
      opacity: 0.95;
    }

    .shape-1 {
      width: 300px;
      height: 300px;
      top: -70px;
      left: -60px;
      animation: floatOne 18s ease-in-out infinite;
    }

    .shape-2 {
      width: 220px;
      height: 220px;
      top: 12%;
      right: 10%;
      animation: floatTwo 20s ease-in-out infinite;
    }

    .shape-3 {
      width: 360px;
      height: 360px;
      top: 38%;
      left: -120px;
      animation: floatThree 22s ease-in-out infinite;
    }

    .shape-4 {
      width: 180px;
      height: 180px;
      top: 55%;
      right: 18%;
      animation: floatOne 17s ease-in-out infinite;
    }

    .shape-5 {
      width: 320px;
      height: 320px;
      bottom: -90px;
      right: -60px;
      animation: floatTwo 23s ease-in-out infinite;
    }

    .shape-6 {
      width: 200px;
      height: 200px;
      bottom: 10%;
      left: 30%;
      animation: floatThree 19s ease-in-out infinite;
    }

    .bg-ring {
      border: 1.5px solid rgba(156, 122, 79, 0.22);
      background: transparent;
      opacity: 0.9;
    }

    .ring-1 {
      width: 420px;
      height: 420px;
      top: 8%;
      right: 24%;
      animation: rotateSlow 34s linear infinite;
    }

    .ring-2 {
      width: 280px;
      height: 280px;
      bottom: 14%;
      left: 18%;
      animation: rotateSlowReverse 28s linear infinite;
    }

    .ring-3 {
      width: 180px;
      height: 180px;
      top: 62%;
      right: 38%;
      animation: rotateSlow 24s linear infinite;
    }

    .bg-glow {
      filter: blur(70px);
      opacity: 0.75;
    }

    .glow-1 {
      width: 320px;
      height: 320px;
      background: rgba(222,184,135,0.30);
      top: 10%;
      left: 42%;
      animation: glowMove 16s ease-in-out infinite;
    }

    .glow-2 {
      width: 260px;
      height: 260px;
      background: rgba(255,255,255,0.65);
      top: 45%;
      left: 12%;
      animation: glowMoveTwo 18s ease-in-out infinite;
    }

    .glow-3 {
      width: 300px;
      height: 300px;
      background: rgba(200,159,106,0.24);
      bottom: 5%;
      right: 12%;
      animation: glowMove 20s ease-in-out infinite;
    }

    @keyframes floatOne {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(35px, -25px) scale(1.08); }
    }

    @keyframes floatTwo {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(-30px, 28px) scale(0.96); }
    }

    @keyframes floatThree {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(24px, -38px) scale(1.05); }
    }

    @keyframes rotateSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes rotateSlowReverse {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }

    @keyframes glowMove {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(40px, -24px); }
    }

    @keyframes glowMoveTwo {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(-35px, 28px); }
    }
  `]
})
export class AppComponent {
  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo(0, 0);
      });
  }
}