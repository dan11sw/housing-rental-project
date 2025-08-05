import Dexie, { Table } from "dexie";
import { IObjectModel } from "src/models/Object/IObjectModel";
import { IProjectModel } from "src/models/Project/IProjectModel";

/* Переопределённый класс для корневого узла базы данных IndexedDB */
export class RootDB extends Dexie {
  objects!: Table<IObjectModel, number>;
  projects!: Table<IProjectModel, number>;

  constructor() {
    super("RootDB");
    this.version(5).stores({
      objects: "++id",
      projects: "++id",
    });
  }

  /* Удаление объекта из локальной БД */
  deleteObject(objectId: number) {
    return this.transaction("rw", this.objects, () => {
      this.objects.where({ objectId }).delete();
    });
  }
}

/* Экземпляр объекта корневого узла */
export const db = new RootDB();

export const deleteDatabase = async (db: RootDB) => {
  // Удалить базу данных
  await db.delete();
};

/* Очистка всей базы данных */
export function resetDatabase() {
  return db.transaction("rw", db.objects, db.projects, async () => {
    (await db.projects.toArray()).forEach(async (item) => {
      await db.projects.delete(item.id as number);
    });

    (await db.objects.toArray()).forEach(async (item) => {
      await db.objects.delete(item.id as number);
    });

    await Promise.all(db.tables.map((table) => table.clear()));
  });
}

export function deleteProjects() {
  return db.transaction("rw", db.projects, async () => {
    (await db.projects.toArray()).forEach(async (item) => {
      await db.projects.delete(item.id as number);
    });
  });
}
