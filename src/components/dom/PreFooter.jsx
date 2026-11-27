import FruitNinja from '@src/components/dom/prefooter/Index';
import clsx from 'clsx';
import portfolioConfig from '@src/config/portfolio';
import styles from '@src/components/dom/styles/preFooter.module.scss';

function PreFooter() {
  return (
    <section className={clsx(styles.root, 'layout-block-inner')}>
      <div className={styles.textsContainer}>
        <div>
          {portfolioConfig.preFooter.headlineLines.map((line) => (
            <h2 key={line} className="h1">
              {line}
            </h2>
          ))}
        </div>
        <div>
          <h6 className="h6">{portfolioConfig.preFooter.subtitle}</h6>
        </div>
      </div>

      <div className={styles.canvas}>
        <FruitNinja />
      </div>
    </section>
  );
}

export default PreFooter;
