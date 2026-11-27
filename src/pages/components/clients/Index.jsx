import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import Badge from '@src/pages/components/clients/components/Badge';
import clsx from 'clsx';
import { gsap } from 'gsap';
import portfolioConfig from '@src/config/portfolio';
import styles from '@src/pages/components/clients/styles/clients.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Clients() {
  const isMobile = useIsMobile();
  const textRefs = useRef([]);
  const badgeRefs = useRef([]);
  const rootRef = useRef();
  const windowSize = useWindowSize();
  const { items } = portfolioConfig.contents;

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      if (!isMobile) {
        const vw = (coef) => windowSize.height * (coef / 100);
        textRefs.current.forEach((textRef, index) => {
          if (!textRef) return;
          gsap
            .timeline({
              scrollTrigger: {
                trigger: rootRef.current,
                start: index === 0 ? `top-=${vw(35)}` : `top+=${vw(35 + 5.5555556 * index)}`,
                end: index === 0 ? `bottom-=${vw(35 + 5.5555556 * index)}` : `bottom+=${vw(25)}`,
                toggleActions: 'play none reverse none',
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(textRef, {
              top: `${10 + 30 * index + 5.5555556 * index}vw`,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation(textRefs, rootRef, windowSize, isMobile);
    return () => ctx.kill();
  }, [isMobile, windowSize.height]);

  return (
    <section id="contents" ref={rootRef} className={clsx(styles.root, 'layout-grid-inner')}>
      <div className={styles.sectionHeader}>
        <h1 className={clsx(styles.sectionTitle, 'h1')}>
          <AppearByWords>{portfolioConfig.contents.sectionTitle}</AppearByWords>
        </h1>
        <h6 className={clsx(styles.sideLabel, 'h6')}>{portfolioConfig.contents.sideLabel}</h6>
      </div>

      {/* Item 01 */}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>{items[0].number}</AppearTitle>
        </div>
      ) : null}
      <div
        id={items[0].id}
        ref={(el) => {
          badgeRefs.current[0] = el;
        }}
        className={styles.first}
      >
        <Badge name={items[0].badgeName} />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>{items[0].title}</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">{items[0].description}</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.firstEmpty} />
          <div
            ref={(el) => {
              textRefs.current[0] = el;
            }}
            className={styles.firstText}
          >
            <AppearTitle>
              <h6 className="h6">{items[0].number}</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>{items[0].title}</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">{items[0].description}</div>
            </AppearTitle>
          </div>
        </>
      ) : null}

      {/* Item 02 */}
      {!isMobile ? <div className={styles.secondEmpty} /> : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>{items[1].number}</AppearTitle>
        </div>
      ) : null}
      <div
        id={items[1].id}
        ref={(el) => {
          badgeRefs.current[1] = el;
        }}
        className={styles.second}
      >
        <Badge name={items[1].badgeName} />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>{items[1].title}</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">{items[1].description}</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div
            ref={(el) => {
              textRefs.current[1] = el;
            }}
            className={styles.secondText}
          >
            <AppearTitle>
              <h6 className="h6">{items[1].number}</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>{items[1].title}</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">{items[1].description}</div>
            </AppearTitle>
          </div>
          <div className={styles.fourthEmpty} />
        </>
      ) : null}

      {/* Item 03 */}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>{items[2].number}</AppearTitle>
        </div>
      ) : null}
      <div
        id={items[2].id}
        ref={(el) => {
          badgeRefs.current[2] = el;
        }}
        className={styles.third}
      >
        <Badge name={items[2].badgeName} />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>{items[2].title}</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">{items[2].description}</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.fifthEmpty} />
          <div
            ref={(el) => {
              textRefs.current[2] = el;
            }}
            className={styles.thirdText}
          >
            <AppearTitle>
              <h6 className="h6">{items[2].number}</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>{items[2].title}</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">{items[2].description}</div>
            </AppearTitle>
          </div>
        </>
      ) : null}

      {/* Item 04 */}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>{items[3].number}</AppearTitle>
        </div>
      ) : null}
      <div
        id={items[3].id}
        ref={(el) => {
          badgeRefs.current[3] = el;
        }}
        className={styles.fourth}
      >
        <Badge name={items[3].badgeName} />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>{items[3].title}</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">{items[3].description}</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.sixthEmpty} />
          <div
            ref={(el) => {
              textRefs.current[3] = el;
            }}
            className={styles.fourthText}
          >
            <AppearTitle>
              <h6 className="h6">{items[3].number}</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>{items[3].title}</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">{items[3].description}</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default Clients;
