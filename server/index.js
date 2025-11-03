const express = require('express');
const pg = require('pg');
const bodyParser = require('body-parser');

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use('/bootstrap', express.static(__dirname + '/node_modules/bootstrap/dist'))


const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "blogdb",
    password: "mypostgres",
    port: 5432
});
db.connect();

currentUser = null;

app.get('/auth/user', (req, res) => {
    res.json({ currentUser });
  });

app.get('/posts/all', async (req, res) => {
    const result = await db.query(`
      SELECT blogs.blog_id, blogs.title, blogs.body, blogs.date_created,
             blogs.creator_user_id, users.name AS creator_name
      FROM blogs
      JOIN users ON blogs.creator_user_id = users.user_id
      ORDER BY blogs.date_created DESC
    `);
    res.json(result.rows);
  });

app.get('/', async (req, res) => {
    const posts = await db.query(`
        SELECT 
            blogs.blog_id,
            blogs.title,
            blogs.body,
            blogs.date_created,
            blogs.creator_user_id,
            users.name AS creator_name
        FROM blogs
        JOIN users ON blogs.creator_user_id = users.user_id
        ORDER BY blogs.date_created DESC`
    );
    res.render("index.ejs", {posts: posts.rows, currentUser});
    console.log(posts.rows);
});

app.post('/posts', async (req, res) => {
    const { title, text } = req.body;

    const result = await db.query(
        "INSERT INTO blogs (creator_user_id, title, body) VALUES ($1, $2, $3)",
        [currentUser.id, title, text]
    );

    res.redirect('/');
  });

app.delete('/posts/:id', async (req, res) => {
    const id = req.params.id;

    try {
        const result = await db.query(
            "DELETE FROM blogs WHERE blog_id = $1",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        res.status(200).json({ success: true });
    } catch (err) {
        console.error("Error deleting post:", err);
        res.status(500).json({ success: false, message: "Error deleting post" });
    }
});

app.post('/posts/edit/:id', async (req, res) => {
    const id = req.params.id;
    const title = req.body.title;
    const text = req.body.text;

    try {
        const result = await db.query(
            "UPDATE blogs SET title= $1, body = $2, date_created = CURRENT_TIMESTAMP WHERE blog_id = $3",
            [title, text, id]
        );

        if (result.rowCount === 0) {
            // No post with that ID found
            return res.status(404).send("Post not found");
        }

        res.redirect("/");
    } catch (err) {
        console.error("Error updating post:", err);
        res.status(500).send("Error updating post");
    }
});

app.post('/signup', async (req, res) => {
    const userID = req.body.user_id;
    const name = req.body.name;
    const email = req.body.email || null;
    const pw = req.body.password;

    try {
        const existingUser = await db.query(
            "SELECT user_id FROM users WHERE user_id = $1",
            [userID]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({ error: "That username is already taken." });
        }
        const result = await db.query(
            "INSERT INTO users (user_id, name, email, password) VALUES ($1, $2, $3, $4)",
            [userID, name, email, pw]
        );

        console.log("User created:", result.rowCount);

        res.json({ success: true, msg: "User created successfully." });

    } catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({ error: "Error creating user: " + err.message });
    }
});

app.post('/login', async (req, res) => {
    const userID = req.body.user_id;
    const pw = req.body.password;

    try {
        const result = await db.query(
            "SELECT * FROM users WHERE user_id = $1",
            [userID]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({ error: "No account found with that username." });
        }

        const user = result.rows[0];

        if (user.password !== pw) {
            return res.status(400).json({ error: "Incorrect password. Please try again." });
        }

        currentUser = {
            id: user.user_id,
            name: user.name
        };

        return res.json({ success: true, currentUser });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: "Error logging in: " + err.message });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
})
