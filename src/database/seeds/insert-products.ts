import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("products").del();

    // Inserts seed entries
    await knex("products").insert([
        { name: "Nhoque quatro queijos", price: 45 },
        { name: "Lasanha bolonhesa", price: 50 },
        { name: "Pizza calabresa", price: 40 },
        { name: "Salada Caesar", price: 30 },
        { name: "Frango grelhado", price: 35 },
        { name: "Sushi mix", price: 60 },
        { name: "Hambúrguer artesanal", price: 25 },
        { name: "Tacos mexicanos", price: 20 },
        { name: "Curry de frango", price: 55 },
        { name: "Risoto de cogumelos", price: 48 },
        { name: "Bife à parmegiana", price: 52 },
    ]);
};
