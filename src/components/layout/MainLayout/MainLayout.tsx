import React from 'react';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {children}
      </main>
      <footer className={styles.footer}>
        <blockquote className={styles.verse}>
          <p>
            For I am convinced that neither death nor life, neither angels nor demons,
            neither the present nor the future, nor any powers, neither height nor depth,
            nor anything else in all creation, will be able to separate us from the love
            of God that is in Christ Jesus our Lord.
          </p>
          <cite>Romans 8:38-39</cite>
        </blockquote>
        <p>© {new Date().getFullYear()} Raffael Eloi</p>
      </footer>
    </div>
  );
};

export default MainLayout;
