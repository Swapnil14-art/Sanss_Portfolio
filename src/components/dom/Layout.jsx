import Footer from '@src/components/dom/Footer';
import PreFooter from '@src/components/dom/PreFooter';
import styles from '@src/components/dom/styles/layout.module.scss';

function Layout({ children }) {
  return (
    <>
      {children}
      <PreFooter />
      <footer id="contact" className={styles.footer}>
        <Footer />
      </footer>
    </>
  );
}

export default Layout;
