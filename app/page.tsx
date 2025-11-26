'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

interface Fighter {
  name: string;
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  type: 'mecha' | 'dragon';
}

interface Attack {
  name: string;
  damage: number;
  energyCost: number;
  description: string;
}

export default function Home() {
  const [mecha, setMecha] = useState<Fighter>({
    name: 'TITAN-X9',
    hp: 1000,
    maxHp: 1000,
    energy: 100,
    maxEnergy: 100,
    type: 'mecha'
  });

  const [dragon, setDragon] = useState<Fighter>({
    name: 'INFERNO',
    hp: 1200,
    maxHp: 1200,
    energy: 100,
    maxEnergy: 100,
    type: 'dragon'
  });

  const [turn, setTurn] = useState<'mecha' | 'dragon'>('mecha');
  const [battleLog, setBattleLog] = useState<string[]>(['Battle begins! Choose your attack!']);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string>('');
  const [animating, setAnimating] = useState(false);

  const mechaAttacks: Attack[] = [
    { name: 'Plasma Cannon', damage: 150, energyCost: 30, description: 'High-energy beam' },
    { name: 'Missile Barrage', damage: 200, energyCost: 45, description: 'Multiple explosives' },
    { name: 'EMP Blast', damage: 100, energyCost: 25, description: 'Disrupts enemy' },
    { name: 'Repair Protocol', damage: -150, energyCost: 40, description: 'Restore HP' }
  ];

  const dragonAttacks: Attack[] = [
    { name: 'Dragon Breath', damage: 180, energyCost: 35, description: 'Scorching flames' },
    { name: 'Tail Sweep', damage: 120, energyCost: 20, description: 'Crushing blow' },
    { name: 'Ancient Roar', damage: 220, energyCost: 50, description: 'Devastating sound' },
    { name: 'Regenerate', damage: -180, energyCost: 40, description: 'Heal wounds' }
  ];

  const mechaAttack = (attack: Attack) => {
    if (mecha.energy < attack.energyCost || animating || gameOver) return;

    setAnimating(true);

    setMecha(prev => ({ ...prev, energy: prev.energy - attack.energyCost }));

    if (attack.damage > 0) {
      setDragon(prev => {
        const newHp = Math.max(0, prev.hp - attack.damage);
        if (newHp === 0) {
          setGameOver(true);
          setWinner('TITAN-X9 WINS!');
        }
        return { ...prev, hp: newHp };
      });
      setBattleLog(prev => [...prev, `TITAN-X9 uses ${attack.name}! Deals ${attack.damage} damage!`]);
    } else {
      setMecha(prev => ({ ...prev, hp: Math.min(prev.maxHp, prev.hp - attack.damage) }));
      setBattleLog(prev => [...prev, `TITAN-X9 uses ${attack.name}! Restores ${-attack.damage} HP!`]);
    }

    setTimeout(() => {
      setAnimating(false);
      if (!gameOver) {
        setTurn('dragon');
        setTimeout(() => dragonAI(), 1500);
      }
    }, 1000);
  };

  const dragonAI = () => {
    if (gameOver) return;

    const availableAttacks = dragonAttacks.filter(a => a.energyCost <= dragon.energy);
    if (availableAttacks.length === 0) {
      setBattleLog(prev => [...prev, 'INFERNO has no energy! Turn skipped.']);
      setTurn('mecha');
      setDragon(prev => ({ ...prev, energy: Math.min(prev.maxEnergy, prev.energy + 30) }));
      return;
    }

    const shouldHeal = dragon.hp < dragon.maxHp * 0.3 && dragon.energy >= 40;
    const attack = shouldHeal && availableAttacks.find(a => a.damage < 0)
      ? availableAttacks.find(a => a.damage < 0)!
      : availableAttacks[Math.floor(Math.random() * availableAttacks.length)];

    setAnimating(true);
    setDragon(prev => ({ ...prev, energy: prev.energy - attack.energyCost }));

    if (attack.damage > 0) {
      setMecha(prev => {
        const newHp = Math.max(0, prev.hp - attack.damage);
        if (newHp === 0) {
          setGameOver(true);
          setWinner('INFERNO WINS!');
        }
        return { ...prev, hp: newHp };
      });
      setBattleLog(prev => [...prev, `INFERNO uses ${attack.name}! Deals ${attack.damage} damage!`]);
    } else {
      setDragon(prev => ({ ...prev, hp: Math.min(prev.maxHp, prev.hp - attack.damage) }));
      setBattleLog(prev => [...prev, `INFERNO uses ${attack.name}! Restores ${-attack.damage} HP!`]);
    }

    setTimeout(() => {
      setAnimating(false);
      setTurn('mecha');
      setMecha(prev => ({ ...prev, energy: Math.min(prev.maxEnergy, prev.energy + 25) }));
    }, 1000);
  };

  const resetGame = () => {
    setMecha({
      name: 'TITAN-X9',
      hp: 1000,
      maxHp: 1000,
      energy: 100,
      maxEnergy: 100,
      type: 'mecha'
    });
    setDragon({
      name: 'INFERNO',
      hp: 1200,
      maxHp: 1200,
      energy: 100,
      maxEnergy: 100,
      type: 'dragon'
    });
    setTurn('mecha');
    setBattleLog(['Battle begins! Choose your attack!']);
    setGameOver(false);
    setWinner('');
    setAnimating(false);
  };

  useEffect(() => {
    const logContainer = document.querySelector(`.${styles.battleLog}`);
    if (logContainer) {
      logContainer.scrollTop = logContainer.scrollHeight;
    }
  }, [battleLog]);

  return (
    <div className={styles.container}>
      <div className={styles.background}></div>

      <h1 className={styles.title}>ARCHETYPE WARS</h1>
      <div className={styles.subtitle}>CYBERPUNK MECHA VS FANTASY DRAGON</div>

      <div className={styles.battlefield}>
        {/* Mecha */}
        <div className={`${styles.fighter} ${styles.mechaFighter} ${turn === 'mecha' && !gameOver ? styles.activeFighter : ''} ${animating && turn === 'dragon' ? styles.damaged : ''}`}>
          <div className={styles.fighterSprite}>
            <div className={styles.mecha}>
              <div className={styles.mechaHead}>
                <div className={styles.mechaEye}></div>
                <div className={styles.mechaEye}></div>
              </div>
              <div className={styles.mechaBody}>
                <div className={styles.mechaCoreGlow}></div>
              </div>
              <div className={styles.mechaArm} style={{left: '-20px'}}></div>
              <div className={styles.mechaArm} style={{right: '-20px'}}></div>
              <div className={styles.mechaLeg} style={{left: '10px'}}></div>
              <div className={styles.mechaLeg} style={{right: '10px'}}></div>
            </div>
          </div>
          <div className={styles.fighterInfo}>
            <h2>{mecha.name}</h2>
            <div className={styles.statBar}>
              <span>HP</span>
              <div className={styles.barContainer}>
                <div
                  className={styles.hpBar}
                  style={{width: `${(mecha.hp / mecha.maxHp) * 100}%`}}
                ></div>
              </div>
              <span>{mecha.hp}/{mecha.maxHp}</span>
            </div>
            <div className={styles.statBar}>
              <span>EN</span>
              <div className={styles.barContainer}>
                <div
                  className={styles.energyBar}
                  style={{width: `${(mecha.energy / mecha.maxEnergy) * 100}%`}}
                ></div>
              </div>
              <span>{mecha.energy}/{mecha.maxEnergy}</span>
            </div>
          </div>
        </div>

        {/* Dragon */}
        <div className={`${styles.fighter} ${styles.dragonFighter} ${turn === 'dragon' && !gameOver ? styles.activeFighter : ''} ${animating && turn === 'mecha' ? styles.damaged : ''}`}>
          <div className={styles.fighterSprite}>
            <div className={styles.dragon}>
              <div className={styles.dragonHead}>
                <div className={styles.dragonEye}></div>
                <div className={styles.dragonEye}></div>
                <div className={styles.dragonHorn} style={{left: '10px'}}></div>
                <div className={styles.dragonHorn} style={{right: '10px'}}></div>
              </div>
              <div className={styles.dragonBody}>
                <div className={styles.dragonScale}></div>
                <div className={styles.dragonScale}></div>
                <div className={styles.dragonScale}></div>
              </div>
              <div className={styles.dragonWing} style={{left: '-40px'}}></div>
              <div className={styles.dragonWing} style={{right: '-40px'}}></div>
              <div className={styles.dragonTail}></div>
            </div>
          </div>
          <div className={styles.fighterInfo}>
            <h2>{dragon.name}</h2>
            <div className={styles.statBar}>
              <span>HP</span>
              <div className={styles.barContainer}>
                <div
                  className={styles.hpBar}
                  style={{width: `${(dragon.hp / dragon.maxHp) * 100}%`}}
                ></div>
              </div>
              <span>{dragon.hp}/{dragon.maxHp}</span>
            </div>
            <div className={styles.statBar}>
              <span>EN</span>
              <div className={styles.barContainer}>
                <div
                  className={styles.energyBar}
                  style={{width: `${(dragon.energy / dragon.maxEnergy) * 100}%`}}
                ></div>
              </div>
              <span>{dragon.energy}/{dragon.maxEnergy}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Battle Log */}
      <div className={styles.battleLog}>
        {battleLog.map((log, i) => (
          <div key={i} className={styles.logEntry}>{log}</div>
        ))}
      </div>

      {/* Controls */}
      {!gameOver ? (
        <div className={styles.controls}>
          {turn === 'mecha' ? (
            <>
              <h3>Your Turn - Choose Attack:</h3>
              <div className={styles.attackButtons}>
                {mechaAttacks.map((attack) => (
                  <button
                    key={attack.name}
                    onClick={() => mechaAttack(attack)}
                    disabled={mecha.energy < attack.energyCost || animating}
                    className={styles.attackButton}
                  >
                    <div className={styles.attackName}>{attack.name}</div>
                    <div className={styles.attackDesc}>{attack.description}</div>
                    <div className={styles.attackStats}>
                      {attack.damage > 0 ? `DMG: ${attack.damage}` : `HEAL: ${-attack.damage}`} | EN: {attack.energyCost}
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className={styles.waiting}>Dragon's turn...</div>
          )}
        </div>
      ) : (
        <div className={styles.gameOver}>
          <h2 className={styles.winnerText}>{winner}</h2>
          <button onClick={resetGame} className={styles.resetButton}>
            NEW BATTLE
          </button>
        </div>
      )}
    </div>
  );
}
