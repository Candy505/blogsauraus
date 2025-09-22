import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="A blue and friendly homepage"
    >
      <div className={styles.homeBackground}>
        {/* 👇 Text box aligned to left corner */}
        <div className={styles.textBox}>
          
          <img
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNG8zcGMwczhpeTBkZXpoZnpxNTQ0bzNjNG14czhvc2V2NXJ5anA1OCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/brsEO1JayBVja/giphy.gif"
            alt="Welcome GIF"
            style={{
               width: "180px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          />
         
         <details className={styles.dropdown}>
  <summary>💡 Why this exists?</summary>
  <p>
    This site is my space to share what I learn, explore ideas, and break down 
    tech concepts into simple words. Think of it as a notebook you’re 
    invited to read—sometimes messy, sometimes fun, but always honest.  
  </p>
</details>

<details className={styles.dropdown}>
  <summary>💡 Why am I doing this?</summary>
  <p>I hope I add on to your knowledge ✨</p>
</details>

        </div>
      </div>
    </Layout>
  );
}

