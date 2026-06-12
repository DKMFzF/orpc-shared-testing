import Image from "next/image";
import { CreatePlanetForm } from "@/app/_components/create-planet-form";
import { client } from "@/lib/orpc";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function Home() {
  const planets = await client.planet.list({ limit: 10, cursor: 0 });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Тестирования oRPC и бека на NestJs</h1>
          <p>
            Тут для примера идёт обращения к ручки с планетами
            на get и post запросы
          </p>
        </div>

        <CreatePlanetForm />

        <ul className={styles.planetList}>
          {planets.map((planet) => (
            <li key={planet.id} className={styles.planetCard}>
              {planet.imageUrl && (
                <Image
                  src={planet.imageUrl}
                  alt={planet.name}
                  width={80}
                  height={80}
                  className={styles.planetImage}
                />
              )}
              <div className={styles.planetInfo}>
                <h2>{planet.name}</h2>
                {planet.description && <p>{planet.description}</p>}
                <span className={styles.creator}>
                  by {planet.creator.name} ({planet.creator.email})
                </span>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
