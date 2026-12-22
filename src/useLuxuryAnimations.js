
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useLuxuryAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // HERO ANIMATION
      const hero = document.querySelector("main");

      if (hero) {
        const title = hero.querySelector("h1");
        const subtitle = hero.querySelector("p");
        const image = hero.querySelector("img");

        const intro = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        if (title) {
          intro.from(title, {
            y: 35,
            autoAlpha: 0,
            duration: 1,
          });
        }

        if (subtitle) {
          intro.from(
            subtitle,
            {
              y: 20,
              autoAlpha: 0,
              duration: 0.8,
            },
            "-=0.6"
          );
        }

        if (image) {
          intro.from(
            image,
            {
              y: 40,
              scale: 0.96,
              autoAlpha: 0,
              duration: 1.2,
            },
            "-=0.7"
          );
        }
      }

      // SECTION SCROLL REVEAL
      gsap.utils.toArray("main section").forEach((section) => {
        const heading = section.querySelector("h2");

        if (heading) {
          gsap.from(heading, {
            y: 30,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          });
        }
      });

      // PRODUCT CARDS
      const products = gsap.utils.toArray(
        ".product-card, .product-item, [data-product-card]"
      );

      products.forEach((product) => {
        gsap.from(product, {
          y: 35,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: product,
            start: "top 92%",
            once: true,
          },
        });
      });

      // NAVBAR
      const navbar = document.querySelector("header");

      if (navbar) {
        gsap.from(navbar, {
          y: -20,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power2.out",
        });
      }
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);
}
