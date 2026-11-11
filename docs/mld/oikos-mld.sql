Drop database if exists oikos;
Create database oikos;

USE oikos;

Create table users (
    id int primary key auto_increment,
    firstname varchar(50) not null,
    lastname varchar(50) not null,
    email varchar(100) not null unique,
    birthdate date not null,
    password varchar(255) not null,
    monthly_net_income decimal(10,2) not null,
    annual_gross_income decimal(10,2) not null
);

create table categories (
    id int primary key auto_increment,
    type varchar(50) not null,
    user_id int not null,
    CONSTRAINT fk_categories_users
        FOREIGN KEY (user_id) 
        REFERENCES users(id ) 
        ON DELETE CASCADE
); 

create table expenses (
    id int primary key auto_increment,
    amount decimal(10,2) not null,
    frequency_months int not null,
    reference_date date not null,
    category_id int not null,
    CONSTRAINT fk_expenses_categories
        FOREIGN KEY (category_id) 
        REFERENCES categories(id)  
        ON DELETE CASCADE
);

create table goals (
    id int primary key auto_increment,
    label varchar(50) not null,
    price decimal(10,2) not null,
    current_savings decimal(10,2) not null,
    monthly_savings decimal(10,2) not null,
    is_main boolean not null,
    user_id int not null,
    CONSTRAINT fk_goals_users
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE,
    CONSTRAINT UniqueGoal UNIQUE (label, user_id),
    CONSTRAINT CheckGoalPrice CHECK (price > 0),
    CONSTRAINT CheckGoalCurrentSavings CHECK (current_savings >= 0)
);
