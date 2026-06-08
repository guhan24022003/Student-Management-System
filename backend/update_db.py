import sqlite3

def update_db():
    with sqlite3.connect("students.db") as conn:
        cursor = conn.cursor()

       
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS attendance (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id INTEGER NOT NULL,
                date TEXT NOT NULL,
                status TEXT NOT NULL CHECK(status IN ('present', 'absent')),
                recitation REAL,
                test REAL,
                FOREIGN KEY (student_id) REFERENCES students(id)
            )
        ''')

        conn.commit()
        print("Database updated and attendance table added successfully.")

if __name__ == "__main__":
    update_db()
