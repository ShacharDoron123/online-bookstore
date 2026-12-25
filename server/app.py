import sqlite3
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/api/books")
def get_books():
    db = sqlite3.connect("books.db")
    db.row_factory = sqlite3.Row
    books = db.execute("select * from books").fetchall()
    db.close()
    result = []                     
    for row in books:          
        item = dict(row)             
        item["finalPrice"] = round(item["price"] * (1 - (item["discount"] / 100)), 2)
        result.append(item)        
    return jsonify(result)       


if __name__ == "__main__":
    app.run(port=5000, debug=True)
