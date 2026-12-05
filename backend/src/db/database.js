import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

export function openDatabase(filename) {
  if (filename !== ":memory:") {
    mkdirSync(path.dirname(filename), { recursive: true });
  }

  const db = new DatabaseSync(filename);

  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA busy_timeout=5000;

    CREATE TABLE IF NOT EXISTS demo_requests (
      id TEXT PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      locale TEXT NOT NULL,
      consent_version TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS android_beta_requests (
 id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, locale TEXT NOT NULL,
 consent_version TEXT NOT NULL, created_at TEXT NOT NULL
 );
 CREATE TRIGGER IF NOT EXISTS queue_android_beta
 AFTER INSERT ON android_beta_requests
 BEGIN
 INSERT OR IGNORE INTO telegram_queue(request_id) VALUES(NEW.id);
 END;
 CREATE TABLE IF NOT EXISTS telegram_queue (
      request_id TEXT PRIMARY KEY,
      next_attempt INTEGER NOT NULL DEFAULT 0
    );

    CREATE TRIGGER IF NOT EXISTS queue_demo_telegram
    AFTER INSERT ON demo_requests
    BEGIN
      INSERT OR IGNORE INTO telegram_queue (request_id)
      VALUES (NEW.id);
    END;
  `);

  const insert = db.prepare(`
    INSERT INTO demo_requests (
      id, first_name, last_name, email,
      locale, consent_version, created_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT DO NOTHING
  `);

  return {
    saveAndroidBeta(data, id) {
      db.prepare(
        "INSERT INTO android_beta_requests (id,email,locale,consent_version,created_at) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING",
      ).run(
        id,
        data.email,
        data.locale,
        "android-beta-2026-12-05",
        new Date().toISOString(),
      );
    },
    save(data, id) {
      insert.run(
        id,
        data.firstName,
        data.lastName,
        data.email,
        data.locale,
        "demo-2026-10-14",
        new Date().toISOString(),
      );
    },

    nextNotification() {
      return db
        .prepare(
          `
        SELECT d.*
        FROM telegram_queue q
        JOIN (
 SELECT *, 'demo' AS request_type FROM demo_requests
 UNION ALL
 SELECT id, '' AS first_name, '' AS last_name, email, locale, consent_version, created_at, 'android-beta' AS request_type FROM android_beta_requests
 ) d ON d.id = q.request_id
        WHERE q.next_attempt <= ?
        ORDER BY d.created_at
        LIMIT 1
      `,
        )
        .get(Date.now());
    },

    notificationSent(id) {
      db.prepare("DELETE FROM telegram_queue WHERE request_id = ?").run(id);
    },

    notificationFailed(id, delay) {
      db.prepare(
        `
        UPDATE telegram_queue
        SET next_attempt = ?
        WHERE request_id = ?
      `,
      ).run(Date.now() + delay, id);
    },

    close() {
      db.close();
    },

    count() {
      return db.prepare("SELECT count(*) AS count FROM demo_requests").get()
        .count;
    },
  };
}
