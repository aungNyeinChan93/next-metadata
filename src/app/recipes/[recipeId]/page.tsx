import React from "react";
import Link from "next/link";
import { Metadata } from "next";

interface Props {
  params: Promise<{ recipeId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { recipeId } = await params;
  const recipe = await getRecipeById(recipeId);
  return {
    title: `The Best Recipes -${recipe?.name}`,
    description: `${recipe?.name} ${JSON.stringify(recipe?.instructions)}`,
    keywords: [`${recipe?.name}`],
    openGraph: {
      images: recipe?.image,
    },
  };
}

export async function getRecipeById(id: string) {
  const recipe = await fetch(`https://dummyjson.com/recipes/${id}`).then(
    (res) => res.json()
  );
  return recipe;
}

const RecipeDetail = async ({ params }: Props) => {
  const { recipeId } = await params;
  const recipe = await getRecipeById(recipeId);
  return (
    <React.Fragment>
      <main className="w-full min-h-screen flex justify-center items-center">
        {recipe && (
          <>
            <Link
              className="py-2 px-4 bg-slate-600 text-black mx-3 rounded-2xl"
              href={`/recipes/${
                Number(recipeId) > 1 ? Number(recipeId) - 1 : 1
              }`}
            >
              Back
            </Link>
            <img
              src={recipe.image}
              alt="img"
              className="w-100 h-100 object-center rounded-2xl"
            />
            <Link
              className="py-2 px-4 bg-slate-600 text-black mx-3 rounded-2xl"
              href={`/recipes/${
                Number(recipeId) < 50 ? Number(recipeId) + 1 : 50
              }`}
            >
              Next
            </Link>
          </>
        )}
      </main>
    </React.Fragment>
  );
};

export default RecipeDetail;
