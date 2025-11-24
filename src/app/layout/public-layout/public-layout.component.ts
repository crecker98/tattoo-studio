import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet],
  templateUrl: './public-layout.component.html',
  styleUrl: './public-layout.component.css',
})
export class PublicLayoutComponent implements AfterViewInit {
  @ViewChild('navbar') navbar!: ElementRef;
  @ViewChild('logo') logo!: ElementRef;

  ngAfterViewInit() {
    // Stato iniziale: navbar completamente trasparente
    gsap.set(this.navbar.nativeElement, {
      backgroundColor: "rgba(0, 0, 0, 0)",
      height: "96px",
      boxShadow: "none"
    });

    gsap.set(this.logo.nativeElement, {
      scale: 1
    });

    // Effetto shrink on scroll
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 30;

      gsap.to(this.navbar.nativeElement, {
        height: scrolled ? "70px" : "96px",
        backgroundColor: scrolled ? "rgba(0,0,0,0.65)" : "rgba(0,0,0,0)",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.15)" : "none",
        duration: 0.3,
        ease: "power2.out"
      });

      gsap.to(this.logo.nativeElement, {
        scale: scrolled ? 0.8 : 1,
        duration: 0.3,
        ease: "power2.out"
      });
    });
  }
}
