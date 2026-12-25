import sqlite3
import json

with open("books.json", 'r', encoding="utf-8") as file:
    books = json.load(file)

db = sqlite3.connect("books.db")

db.execute("DROP TABLE IF EXISTS books")

db.execute("""
    CREATE TABLE books (
        id        INTEGER PRIMARY KEY AUTOINCREMENT,
        name      TEXT,
        author    TEXT,
        date      TEXT,
        price     REAL,
        pages     INTEGER,
        coverType TEXT,
        isbn      TEXT,
        publisher TEXT,
        language  TEXT,
        genre     TEXT,
        category  TEXT,
        img       TEXT,
        badge     TEXT,
        Summary   TEXT,
        discount  INTEGER DEFAULT 0
    )
""")

for book in books:
    if book["badge"] == "summer sale":
        discount = 5
    else:
        discount = 0
    db.execute("INSERT INTO books(name, author, date, price, pages, coverType, isbn, publisher, language, genre, category, img, badge, Summary, discount) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",(book["name"],book["author"],book["date"],book["price"],book["pages"],book["coverType"],book["isbn"],book["publisher"],book["language"],book["genre"],book["category"],book["img"],book.get("badge"),book["Summary"],discount,))
db.commit()  
db.close() 