import { Component, AfterViewInit, ElementRef, inject, signal } from '@angular/core';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { CountUpDirective } from './countup.directive';
import { data } from './data';

interface NavLink {
  id: string;
  label: string;
}

@Component({
  selector: 'app-root',
  imports: [IconComponent, RevealDirective, CountUpDirective],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  protected readonly data = data;

  protected readonly roles = ['Software Developer'];

  protected readonly codeHtml = [
    `<span class="code-line" style="--d:0s"><span class="tok-kw">public class</span> <span class="tok-cls">Developer</span> {</span>`,
    `<span class="code-line" style="--d:0.5s">  <span class="tok-kw">String</span> role = <span class="tok-str">"Software Developer"</span>;</span>`,
    `<span class="code-line" style="--d:1s">  <span class="tok-kw">String</span>[] stack = { <span class="tok-str">"Java"</span>, <span class="tok-str">"Spring Boot"</span>, <span class="tok-str">"Angular"</span>, <span class="tok-str">"SQL"</span> };</span>`,
    `<span class="code-line" style="--d:1.5s">  <span class="tok-kw">int</span> experience = <span class="tok-num">1</span>;</span>`,
    `<span class="code-line" style="--d:2s">  <span class="tok-kw">boolean</span> openToWork = <span class="tok-kw">true</span>;</span>`,
    `<span class="code-line" style="--d:2.5s">}</span>`,
    `<span class="code-cursor" aria-hidden="true"></span>`,
  ].join('\n');

  protected readonly consoleHtml = [
    `<span class="console-line" style="--d:3.2s"><span class="console-prompt">&gt;</span> Compiling Developer.java ...</span>`,
    `<span class="console-line" style="--d:3.8s"><span class="console-ok">BUILD SUCCESSFUL</span></span>`,
    `<span class="console-line" style="--d:4.4s"><span class="console-prompt">&gt;</span> Running: Developer.main</span>`,
    `<span class="console-line" style="--d:5.1s">Hello, I'm NITHISH BABU G</span>`,
    `<span class="console-line" style="--d:5.7s">Role: Software Developer</span>`,
    `<span class="console-line" style="--d:6.3s">Stack: Java, Spring Boot, Angular, SQL</span>`,
    `<span class="console-line" style="--d:6.9s">Experience: 1 year</span>`,
    `<span class="console-line" style="--d:7.5s">Open to work: true</span>`,
    `<span class="console-line" style="--d:8.1s"><span class="console-ok">Process finished with exit code 0</span></span>`,
    `<span class="console-cursor" aria-hidden="true"></span>`,
  ].join('\n');

  protected readonly navLinks: NavLink[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly profileOpen = signal(false);
  protected readonly active = signal('home');
  protected readonly progress = signal(0);
  protected readonly showTop = signal(false);
  protected readonly typed = signal('');
  protected readonly openProject = signal(-1);
  protected readonly tipX = signal<number | null>(null);

  private readonly el = inject(ElementRef);
  private readonly sectionIds = ['home', ...this.navLinks.map((link) => link.id)];
  private typeTimer: number | undefined;

  constructor() {
    const onScroll = (): void => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      this.progress.set(height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0);
      this.scrolled.set(scrollTop > 8);
      this.showTop.set(scrollTop > 600);
      this.updateActive();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('click', (event) => {
      const target = event.target as Element | null;
      if (this.profileOpen() && target && !target.closest('.profile-card, .avatar-btn')) {
        this.profileOpen.set(false);
      }
    });
    onScroll();
  }

  ngAfterViewInit(): void {
    this.startTyping();
  }

  scrollTo(id: string): void {
    this.menuOpen.set(false);
    this.profileOpen.set(false);
    this.active.set(id);
    const section = document.getElementById(id);
    if (section) {
      section.querySelectorAll<HTMLElement>('.reveal:not(.revealed)').forEach((el) => {
        el.style.transition = 'none';
        el.classList.add('revealed');
      });
      section.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        section.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
          el.style.transition = '';
        });
      }, 120);
    }
  }

  toggleProfile(): void {
    this.menuOpen.set(false);
    this.profileOpen.set(!this.profileOpen());
  }

  mailLink(): string {
    const subject = 'Portfolio Contact Inquiry';
    const body =
      'Hi Nithish,\n\nI came across your portfolio and would like to get in touch with you.\n\n\nRegards,\n[Your Name]';
    const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return mailto;
  }

  toggleProject(index: number): void {
    this.openProject.set(this.openProject() === index ? -1 : index);
  }

  onTipMove(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    this.tipX.set(Math.round(event.clientX - rect.left));
  }

  private startTyping(): void {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const type = (): void => {
      const word = this.roles[roleIndex];
      this.typed.set(word.slice(0, charIndex));
      if (!deleting) {
        charIndex += 1;
        if (charIndex > word.length) {
          deleting = true;
          this.typeTimer = window.setTimeout(type, 1800);
          return;
        }
        this.typeTimer = window.setTimeout(type, 65);
      } else {
        charIndex -= 1;
        if (charIndex < 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % this.roles.length;
          this.typeTimer = window.setTimeout(type, 450);
          return;
        }
        this.typeTimer = window.setTimeout(type, 35);
      }
    };
    this.typeTimer = window.setTimeout(type, 600);
  }

  private updateActive(): void {
    const scrollY = window.scrollY;
    if (scrollY < 80) {
      this.active.set('home');
      return;
    }
    const doc = document.documentElement;
    const isBottom = scrollY > 300 && window.innerHeight + scrollY >= doc.scrollHeight - 25;
    if (isBottom) {
      this.active.set('contact');
      return;
    }
    const offset = scrollY + 140;
    let current = 'home';
    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= offset) {
        current = id;
      }
    }
    this.active.set(current);
  }
}
