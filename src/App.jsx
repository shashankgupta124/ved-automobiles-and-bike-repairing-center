import { useEffect, useState } from 'react';
import business from './business.json';
import Page from './Page';
import { Header, Footer, MobileDock, BackToTop, ThemePicker } from './UI';

// Page composition, gallery state and scroll effects live here.
// Edit content in business.json, sections in Page.jsx, shared UI in UI.jsx.

export default function App() {
    const [brokenPhotos, setBrokenPhotos] = useState([]);
    const photos = business.gallery.filter((photo) => photo.src && !brokenPhotos.includes(photo.src));
    const markBroken = (src) => setBrokenPhotos((previous) => (previous.includes(src) ? previous : [...previous, src]));

    // PAGE EFFECTS: reveals, active navigation, scroll progress and hero motion.
    useEffect(() => {
        const root = document.documentElement;
        root.classList.add('js');
        const observers = [];
        const revealElements = document.querySelectorAll('.rv');

        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('in');
                            revealObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
            );
            revealElements.forEach((element) => revealObserver.observe(element));
            const navObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            document.querySelectorAll('.nav a').forEach((link) => {
                                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
                            });
                        }
                    });
                },
                { rootMargin: '-45% 0px -50% 0px' },
            );
            document.querySelectorAll('main section[id]').forEach((section) => navObserver.observe(section));
            observers.push(revealObserver, navObserver);
        } else {
            revealElements.forEach((element) => element.classList.add('in'));
        }

        const header = document.getElementById('header');
        const progress = document.getElementById('progress');
        const dock = document.getElementById('dock');
        const backToTop = document.getElementById('backToTop');
        const stage = document.getElementById('wheelStage');
        const tilt = document.getElementById('wheelTilt');
        const hero = document.getElementById('home');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = null;
        const updateScroll = () => {
            const y = window.scrollY;
            const height = root.scrollHeight - window.innerHeight;
            header.classList.toggle('scrolled', y > 30);
            progress.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, y / height)) : 0})`;
            dock.classList.toggle('show', y > window.innerHeight * 0.6);

            backToTop?.classList.toggle('show', y > window.innerHeight * 0.6);

            if (!reduceMotion && y < window.innerHeight * 1.2) {
                stage.style.transform = `translate3d(0,${y * 0.22}px,0) rotate(${y * 0.04}deg)`;
            }
            frame = null;
        };
        const onScroll = () => {
            if (frame === null) frame = window.requestAnimationFrame(updateScroll);
        };
        const onMouseMove = (event) => {
            const bounds = hero.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            tilt.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
        };
        const onMouseLeave = () => {
            tilt.style.transform = '';
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        updateScroll();
        if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
            hero.addEventListener('mousemove', onMouseMove);
            hero.addEventListener('mouseleave', onMouseLeave);
        }
        return () => {
            observers.forEach((observer) => observer.disconnect());
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame !== null) window.cancelAnimationFrame(frame);
            hero.removeEventListener('mousemove', onMouseMove);
            hero.removeEventListener('mouseleave', onMouseLeave);
            root.classList.remove('js');
        };
    }, []);

    return (
        <>
            <Header hasGallery={photos.length > 0} />
            <Page photos={photos} onImageError={markBroken} />
            <Footer hasGallery={photos.length > 0} />
            <MobileDock />
            <BackToTop />
            <ThemePicker />
        </>
    );
}
