"use server";

export const postAboutMe = async (data) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_URL}/api/postAboutMe`,
    {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  return response.json();
};
