
"use client";

import { useState, useEffect } from "react";
import styles from "./Pet.module.css";

export default function Pet() {
  const [pet, setPet] = useState(null);
  const [error, setError] = useState("");
  const [contributions, setContributions] = useState(null);
  const [contributionLoading, setContributionLoading] = useState(true);
  const [contributionError, setContributionError] = useState("");

  useEffect(() => {
    
    async function getPet() {
      try {
        const response = await fetch("/api/pet");

        if (!response.ok) {
          throw new Error("API request failed: " + response.status);
        }

        const data = await response.json();
  
        setPet(data);

      } catch (err) {
        setError(err.message);
      }
    }

    getPet();
  }, []);
  useEffect(() => {
  async function getContributions() {
    try {
      const response = await fetch("/api/github/contributions");

      if (!response.ok) {
        throw new Error("Failed to fetch contributions");
      }

      const data = await response.json();
      setContributions(data);

    } catch (err) {
      setContributionError(err.message);
    } finally {
      setContributionLoading(false);
    }
  }

  getContributions();
}, []);
  useEffect(() => {
    if (pet === null || contributions === null) {
      return;
    }

    const total = contributions.totalContributions;

    const savedXP = localStorage.getItem("buddyXP");
    const currentXP =
      savedXP === null ? pet.xp : Number(savedXP);

    const safeXP = Number.isFinite(currentXP)
      ? currentXP
      : pet.xp;

    const lastRewarded = localStorage.getItem(
      "lastRewardedContributions"
    );

    // First time: save the current total as the starting point.
    if (lastRewarded === null) {
      localStorage.setItem(
        "lastRewardedContributions",
        String(total)
      );

      localStorage.setItem("buddyXP", String(safeXP));
      return;
    }

    const previousTotal = Number(lastRewarded);

    const newContributions = Math.max(
      0,
      total - previousTotal
    );

    const updatedXP = safeXP + newContributions * 10;
    // Calculate Buddy's level from the updated XP.
const updatedLevel = Math.floor(updatedXP / 500) + 1;

    localStorage.setItem("buddyXP", String(updatedXP));

    localStorage.setItem(
      "lastRewardedContributions",
      String(total)
    );

   // Update Buddy if either XP or level has changed.
if (
  updatedXP !== pet.xp ||
  updatedLevel !== pet.level
) {
  setPet((previousPet) => ({
    ...previousPet,
    xp: updatedXP,
    level: updatedLevel,
  }));
}
  }, [pet?.xp, contributions?.totalContributions]);

  if (error) {
    return <p>Error: {error}</p>;
  }
  const xpProgress = pet ? pet.xp % 500 : 0;
const progressPercent = (xpProgress / 500) * 100;
const xpRemaining = 500 - xpProgress;

const achievementList = [
  {
    id: 1,
    icon: "🏆",
    name: "First Contribution",
    description: "Make your first GitHub contribution",
    earned: contributions?.totalContributions > 0,
  },
  {
    id: 2,
    icon: "🔥",
    name: "5 Day Streak",
    description: "Maintain a five-day GitHub streak",
    earned: contributions?.currentStreak >= 5,
  },
  {
    id: 3,
    icon: "💯",
    name: "100 Contributions",
    description: "Reach 100 GitHub contributions",
    earned: contributions?.totalContributions >= 100,
  },
];

  if (pet === null) {
    return <p>Loading pet...</p>;
  }

  
  if (error) {
    return <p className={styles.error}>Pet error: {error}</p>;
  }

  if (pet === null) {
    return <p>Loading Buddy...</p>;
  }

  return (
    <section className={styles.petSection}>
      <div className={styles.petCard}>
        <div className={styles.petAvatar}>
          <span className={styles.petEmoji}>🐶</span>
          <h2 className={styles.petName}>{pet.name} 🐾</h2>
        </div>

        <div className={styles.petDetails}>
          <div>
            <p className={styles.levelLabel}>BUDDY'S CURRENT LEVEL</p>
            <p className={styles.level}>Level {pet.level}</p>
          </div>

          <div className={styles.progressHeader}>
            <span>XP Progress</span>
            <span>{xpProgress} / 500 XP</span>
          </div>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p className={styles.progressHint}>
            {xpRemaining} XP until Level {pet.level + 1}
          </p>
        </div>
      </div>

      {contributionLoading && (
        <p>Loading GitHub contributions...</p>
      )}

      {contributionError && (
        <p className={styles.error}>
          GitHub error: {contributionError}
        </p>
      )}

      {contributions && (
        <>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <p className={styles.statValue}>
                {contributions.totalContributions}
              </p>
              <p className={styles.statLabel}>Total Contributions</p>
            </div>

            <div className={styles.statCard}>
              <p className={styles.statValue}>
                {contributions.currentStreak}
              </p>
              <p className={styles.statLabel}>GitHub Streak (days)</p>
            </div>

            <div className={styles.statCard}>
              <p className={styles.statValue}>{pet.xp}</p>
              <p className={styles.statLabel}>Total XP</p>
            </div>
          </div>

          <div>
            <h3 className={styles.sectionTitle}>Achievements</h3>

            <div className={styles.achievementGrid}>
              {achievementList.map((achievement) => (
                <div
                  className={styles.achievement}
                  key={achievement.id}
                >
                  <span className={styles.achievementIcon}>
                    {achievement.icon}
                  </span>

                  <p className={styles.achievementName}>
                    {achievement.name}
                  </p>

                  <p className={styles.achievementDescription}>
                    {achievement.description}
                  </p>

                  <span
                    className={
                      achievement.earned
                        ? styles.earned
                        : styles.locked
                    }
                  >
                    {achievement.earned ? "✓ UNLOCKED" : "🔒 LOCKED"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {contributionLoading && (
        <p className={styles.statusMessage}>
          Buddy is checking your GitHub activity...
        </p>
      )}
    </section>
  );

}
