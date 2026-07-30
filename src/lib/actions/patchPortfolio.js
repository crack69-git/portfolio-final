"use server";

export const patchAboutMe = async (id, updatedData) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/patchAboutMe/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    },
  );
  return res.json();
};
