import sqlite3

def init_db():
    with sqlite3.connect("students.db") as conn:
        cursor = conn.cursor()

        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                grade TEXT NOT NULL,
                guardian_phone TEXT NOT NULL,
                fees_paid BOOLEAN NOT NULL
            )
        ''')

       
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

       
        cursor.execute("PRAGMA table_info(attendance);")
        columns = [col[1] for col in cursor.fetchall()]

        
        changes = False
        if 'daily_recitation_score' in columns or 'daily_test_score' in columns:
            print("Rebuilding attendance table...")
            cursor.execute("DROP TABLE IF EXISTS attendance_new;")
            cursor.execute('''
                CREATE TABLE attendance_new (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student_id INTEGER NOT NULL,
                    date TEXT NOT NULL,
                    status TEXT NOT NULL CHECK(status IN ('present', 'absent')),
                    recitation REAL,
                    test REAL,
                    FOREIGN KEY (student_id) REFERENCES students(id)
                )
            ''')
            fields = ['id', 'student_id', 'date', 'status']
            if 'daily_recitation_score' in columns:
                fields.append('daily_recitation_score')
            if 'daily_test_score' in columns:
                fields.append('daily_test_score')

            cursor.execute(f'''
                INSERT INTO attendance_new (id, student_id, date, status, recitation, test)
                SELECT id, student_id, date, status, daily_recitation_score, daily_test_score
                FROM attendance
            ''')

            cursor.execute("DROP TABLE attendance;")
            cursor.execute("ALTER TABLE attendance_new RENAME TO attendance;")
            print("Columns updated to recitation and test.")
            changes = True

       
        cursor.execute("PRAGMA table_info(attendance);")
        columns = [col[1] for col in cursor.fetchall()]

        if 'recitation' not in columns:
            cursor.execute("ALTER TABLE attendance ADD COLUMN recitation REAL;")
            print("Column 'recitation' added successfully.")
            changes = True

        if 'test' not in columns:
            cursor.execute("ALTER TABLE attendance ADD COLUMN test REAL;")
            print("Column 'test' added successfully.")
            changes = True

        conn.commit()
        if not changes:
            print("No changes required. Database is ready.")
        else:
            print("Database initialized/updated successfully.")

def check_table_schema():
    with sqlite3.connect("students.db") as conn:
        cursor = conn.cursor()
        print("\n--- Current Attendance Table Schema ---")
        cursor.execute("PRAGMA table_info(attendance);")
        for col in cursor.fetchall():
            print(f"Column Name: {col[1]}, Type: {col[2]}")
        print("---------------------------------------")

if __name__ == "__main__":
    init_db()
    check_table_schema()
