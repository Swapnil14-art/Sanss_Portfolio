/* eslint-disable no-return-assign */
/* eslint-disable no-nested-ternary */
import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Arrow from '@src/components/imageComponents/Arrow';
import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import portfolioConfig from '@src/config/portfolio';
import projects from '@src/constants/projects';
import styles from '@src/pages/components/projects/styles/projects.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Projects() {
  const isMobile = useIsMobile();
  const windowSize = useWindowSize();
  const [isLoading, lenis] = useStore(useShallow((state) => [state.isLoading, state.lenis]));

  const rootRef = useRef();
  const projectRefs = useRef([]);

  const handleSeeClick = (targetId) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;
    if (lenis) {
      lenis.scrollTo(targetElement, {
        duration: 1.5,
        force: true,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      });
    } else {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const setupProjectAnimations = () => {
    const ctx = gsap.context(() => {
      if (!isLoading) {
        projectRefs.current.slice(0, -1).forEach((projectRef, index) => {
          gsap.set(projectRef, { yPercent: 0 });
          gsap
            .timeline({
              scrollTrigger: {
                id: `projectRef-${index}`,
                trigger: rootRef.current,
                start: `top+=${windowSize.height * index}`,
                end: () => `+=${(projectRefs.current.length - 1) * windowSize.height}`,
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(projectRef, {
              yPercent: 100,
              stagger: 1,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupProjectAnimations();
    return () => ctx.kill();
  }, [isLoading, windowSize.height]);

  return (
    <>
      <section id="projects" className={clsx(styles.titleContainer, 'layout-grid-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>
          <AppearByWords>{portfolioConfig.projects.sectionTitle}</AppearByWords>
        </h1>
      </section>
      <section ref={rootRef} className={clsx(styles.root, 'layout-block-inner')}>
        <div className={styles.innerContainer}>
          {projects.map((project, index) => (
            <div id={project.id} key={project.id} className={clsx(styles.card)}>
              <div
                style={
                  !isMobile
                    ? {
                        height: index === projects.length - 1 ? '200svh' : `${200 + 100 * index}svh`,
                        top: index === 0 ? '0px' : '-100svh',
                      }
                    : {
                        height: index === projects.length - 1 ? '100svh' : `${200 + 100 * index}svh`,
                        top: index === 0 ? '0px' : '-50svh',
                      }
                }
                className={styles.projectsWrap}
              >
                <div className={clsx(styles.container, 'layout-grid-inner')}>
                  <div className={styles.projectsDetails}>
                    <h6 className="h6">
                      {project.date} · {project.subtitle}
                    </h6>
                    <h3 className="h3">{project.title}</h3>
                    {!isMobile && <h6 className="p-l">{project.description}</h6>}
                    <div className={styles.seeButtonWrap}>
                      <button type="button" aria-label={`See ${project.title} in Contents`} onClick={() => handleSeeClick(project.contentTargetId)} className={clsx('p-xs', styles.seeButton)}>
                        <span className="p-x">See</span>
                        <Arrow className={styles.seeArrow} />
                      </button>
                    </div>
                  </div>
                  <div className={styles.imageContainer}>
                    <Image src={project.img} fill sizes="100%" alt={`${project.title} — ${project.subtitle}`} />
                  </div>
                </div>
              </div>
              <div ref={(el) => (projectRefs.current[index] = el)} className={styles.canvas}>
                <Image
                  priority
                  className={index === 0 ? styles.firstCard : index === projects.length - 1 ? styles.lastCard : undefined}
                  src={project.img}
                  fill
                  sizes="100%"
                  alt={`${project.title} — ${project.subtitle}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;
