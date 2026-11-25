-- Fichier     : backend/database/schema.sql
-- Auteur      : Ruben ten Cate
-- Date        : 25.11.2026
-- Description : Création de la base et des tables Oikos, d'après le MLD v1.0.
Drop database if exists oikos;
Create database oikos CHARACTER SET utf8mb4;
USE oikos;

Create table users (
    id int primary key auto_increment,
    firstname varchar(50) not null,
    lastname varchar(50) not null,
    email varchar(100) not null,
    birthdate date not null,
    password varchar(255) not null,
    monthly_net_income decimal(10,2) null,
    annual_gross_income decimal(10,2) null,
    CONSTRAINT UniqueUser UNIQUE (email)
);

create table categories (
    id int primary key auto_increment,
    name varchar(100) not null,
    type varchar(100) not null,
    user_id int not null,
    CONSTRAINT UniqueCategory UNIQUE (name, user_id),
    CONSTRAINT fk_categories_users
        FOREIGN KEY (user_id) 
        REFERENCES users(id ) 
        ON DELETE CASCADE,
    CONSTRAINT CheckCategoryType CHECK (type IN ('need', 'want'))
); 

create table expenses (
    id int primary key auto_increment,
    amount decimal(10,2) not null,
    label varchar(50) not null,
    frequency_months int not null,
    reference_date date not null,
    category_id int not null,
    CONSTRAINT UniqueExpense UNIQUE(label, category_id),
    CONSTRAINT CheckExpenseAmount  CHECK (amount > 0),
    CONSTRAINT CheckExpenseFrequency CHECK (frequency_months IN (1,3,6,12)),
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
    CONSTRAINT CheckGoalCurrentSavings CHECK (current_savings >= 0),
    CONSTRAINT CheckGoalMonthlySavings CHECK (monthly_savings >= 0)
);

