"use client";

import { useState } from "react";
import MealPlanner from "./components/MealPlanner";
import RecipeBook from "./components/RecipeBook";
import ShoppingList from "./components/ShoppingList";
import Navigation from "./components/Navigation";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"planner" | "recipes" | "shopping">("planner");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {activeTab === "planner" && <MealPlanner />}
        {activeTab === "recipes" && <RecipeBook />}
        {activeTab === "shopping" && <ShoppingList />}
      </main>
    </div>
  );
}
