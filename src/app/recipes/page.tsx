import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: `The Best Recipes`,
  alternates: {
    canonical: "http://localhost:3000/recipes",
  },
};

export type Recipe = Awaited<ReturnType<typeof getALlRecipes>>;
export async function getALlRecipes() {
  const { recipes } = await fetch(`https://dummyjson.com/recipes`).then((res) =>
    res.json()
  );
  return recipes;
}

const RecipesPage = async () => {
  const recipes: Recipe[] = await getALlRecipes();
  return (
    <React.Fragment>
      <main className="w-full min-h-screen max-w-4xl  bg-cyan-50 mx-auto ">
        <div className="flex justify-center bg-indigo-100/70">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 my-10">
            {Array.isArray(recipes) &&
              recipes?.map((recipe) => (
                <Link key={recipe?.id} href={`/recipes/${recipe?.id}`}>
                  <img
                    src={recipe?.image}
                    alt="img"
                    className="w-40 h-40 rounded-lg object-contain"
                  />
                </Link>
              ))}
          </div>
        </div>
      </main>
    </React.Fragment>
  );
};

export default RecipesPage;
