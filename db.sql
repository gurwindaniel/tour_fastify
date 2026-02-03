CREATE TABLE roles (
    role_id serial PRIMARY KEY ,
    role_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE users (
    id serial PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

