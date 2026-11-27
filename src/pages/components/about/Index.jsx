import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import Image from 'next/image';
import clsx from 'clsx';
import { gsap } from 'gsap';
import portfolioConfig from '@src/config/portfolio';
import styles from '@src/pages/components/about/styles/about.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';

function About() {
  const isMobile = useIsMobile();
  const rootRef = useRef();
  const animatedImageRef = useRef();
  const { skillsAndTools } = portfolioConfig.about;

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      gsap.set(animatedImageRef.current, { top: !isMobile ? '-20vw' : '0' });
      if (!isMobile) {
        gsap.to(animatedImageRef.current, {
          top: '20vw',
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            scroller: document?.querySelector('main'),
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation();
    return () => ctx.kill();
  }, [isMobile]);

  const renderImageContainer = () => (
    <div className={styles.imageContainer}>
      <Image priority src={portfolioConfig.about.portraitSrc} sizes="100%" fill alt={portfolioConfig.about.portraitAlt} />
    </div>
  );

  return (
    <section id="about" ref={rootRef} className={styles.root}>
      <div className={clsx(styles.nameContainer, 'layout-block-inner')}>
        <AppearTitle>
          <h1 className={clsx('h1', 'medium')}>{portfolioConfig.about.greeting}</h1>
          <h1 className={clsx('h1', 'medium')}>{portfolioConfig.about.name}</h1>
        </AppearTitle>
      </div>

      <div className={clsx(styles.container, 'layout-grid-inner')}>
        {isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapper)} ref={animatedImageRef}>
          <AppearTitle>
            {portfolioConfig.about.quoteLines.map((line) => (
              <div key={line} className="p-l">
                {line}
              </div>
            ))}
          </AppearTitle>
        </div>
        {!isMobile ? renderImageContainer() : null}
        <div className={clsx(styles.descWrapperBottom)}>
          {!isMobile ? (
            <AppearTitle key="desktop-descWrapperBottom">
              {portfolioConfig.about.bioDesktopLines.map((line) => (
                <h6 key={line} className="h6">
                  {line}
                </h6>
              ))}
            </AppearTitle>
          ) : (
            <AppearTitle key="mobile-descWrapperBottom">
              {portfolioConfig.about.bioMobileLines.map((line) => (
                <h6 key={line} className="h6">
                  {line}
                </h6>
              ))}
            </AppearTitle>
          )}
          <div className={styles.skillsTools}>
            <div className={styles.skillsToolsRow}>
              <span className={clsx('p-xs', 'bold', styles.skillsToolsLabel)}>{skillsAndTools.skillsLabel}</span>
              <p className={clsx('p-l', styles.skillsToolsValue)}>{skillsAndTools.skills}</p>
            </div>
            <div className={styles.skillsToolsRow}>
              <span className={clsx('p-xs', 'bold', styles.skillsToolsLabel)}>{skillsAndTools.toolsLabel}</span>
              <p className={clsx('p-l', styles.skillsToolsValue)}>{skillsAndTools.tools}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
