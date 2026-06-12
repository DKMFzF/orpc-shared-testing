import { createPlanet } from "@/app/actions/planet";

import styles from "../page.module.css";

export function CreatePlanetForm() {
  return (
    <form action={createPlanet} className={styles.form}>
      <h2 className={styles.formTitle}>Создать планету</h2>

      <label className={styles.field}>
        <span>Название</span>
        <input name="name" type="text" required />
      </label>

      <label className={styles.field}>
        <span>Описание</span>
        <textarea name="description" rows={3} />
      </label>

      <label className={styles.field}>
        <span>Изображение</span>
        <input
          name="image"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
        />
      </label>

      <button type="submit" className={styles.submitButton}>
        Создать
      </button>
    </form>
  );
}
