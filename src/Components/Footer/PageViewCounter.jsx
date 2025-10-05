// PageViewCounter.js
import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { ref, runTransaction, onValue } from "firebase/database";
import styles from "./PageViewCounter.module.css";

function PageViewCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const counterRef = ref(db, "pageViews/count");

    // 🔹 Increment once per page load
    runTransaction(counterRef, (currentValue) => {
      return (currentValue || 0) + 1;
    });

    // 🔹 Subscribe to real-time updates
    const unsubscribe = onValue(counterRef, (snapshot) => {
      if (snapshot.exists()) {
        setCount(snapshot.val());
      }
    });

    return () => unsubscribe();
  }, []); // empty deps → run only once

  return (
    <div>
      <h3 className={styles.pageviewcounter_content}>You’re among the first</h3>
      <h1 className={styles.pageviewcounter_count}>{count}</h1>
      <p className={styles.pageviewcounter_content}>to explore our page!</p>
    </div>
  );
}

export default PageViewCounter;
