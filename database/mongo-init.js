db.createUser({
    user: "admin",
    pwd: "password",
    roles: [
        { role: "readWrite", db: "factorai" }
    ]
});
db.createCollection("analyses");
