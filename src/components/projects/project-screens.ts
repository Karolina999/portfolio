import type { StaticImageData } from "next/image";
import culinaryHome from "@/assets/projects/culinary-home.webp";
import culinaryPhone from "@/assets/projects/culinary-phone.webp";
import culinaryPlanner from "@/assets/projects/culinary-planner.webp";
import culinaryRecipeForm from "@/assets/projects/culinary-recipe-form.webp";
import culinarySearch from "@/assets/projects/culinary-search.webp";
import culinaryShoppingList from "@/assets/projects/culinary-shopping-list.webp";
import culinaryShoppingLists from "@/assets/projects/culinary-shopping-lists.webp";
import portfolioDark from "@/assets/projects/portfolio-dark.webp";
import portfolioExperience from "@/assets/projects/portfolio-experience.webp";
import portfolioHome from "@/assets/projects/portfolio-home.webp";
import portfolioToolkit from "@/assets/projects/portfolio-toolkit.webp";
import type { ProjectId } from "./project-data";

/** Pictures of each project, the main one first. The API has a diagram instead. */
export const screens: Record<ProjectId, StaticImageData[]> = {
  culinaryPlanner: [
    culinaryPlanner,
    culinaryHome,
    culinarySearch,
    culinaryRecipeForm,
    culinaryShoppingLists,
    culinaryShoppingList,
    culinaryPhone,
  ],
  culinaryApi: [],
  portfolio: [
    portfolioHome,
    portfolioDark,
    portfolioExperience,
    portfolioToolkit,
  ],
};
