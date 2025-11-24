import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import gsap from 'gsap';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit {
  @ViewChild('title') title!: ElementRef;
  @ViewChild('subtitle') subtitle!: ElementRef;
  @ViewChild('bg') bg!: ElementRef;

  ngAfterViewInit() {
    gsap.registerPlugin(ScrollTrigger);

    /** HERO ANIMATION */
    const tl = gsap.timeline();

    tl.from(this.title.nativeElement, {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    tl.from(
      this.subtitle.nativeElement,
      {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.5'
    );

    /** PARALLAX SFONDO HERO */
    gsap.to(this.bg.nativeElement, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: this.bg.nativeElement,
        start: 'top top',
        scrub: true,
      },
    });

    /** ANIMAZIONE "SERVIZI" */
    gsap.from('.service-card', {
      opacity: 0,
      y: 60,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.service-card',
        start: 'top 80%',
      },
    });

    /** PORTFOLIO FADE-IN */
    gsap.from('.portfolio-card', {
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.portfolio-card',
        start: 'top 85%',
      },
    });
  }
}
