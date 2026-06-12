"use server";

import { revalidatePath } from "next/cache";
import { client } from "@/lib/orpc";

export async function createPlanet(formData: FormData) {
  const name = formData.get("name");
  const description = formData.get("description");
  const image = formData.get("image");

  if (typeof name !== "string" || !name.trim()) 
    throw new Error("Name is required");

  await client.planet.create({
    name: name.trim(),
    description: description as string,
    image: image as File,
  });

  revalidatePath("/");
}
